// server/lib/moderationQueue.js
//
// The safety net for AI moderation. If Claude couldn't be reached when a
// photo was uploaded (API down, timeout, network blip), the photo was saved
// as 'pending' and kept out of the vote. Every few minutes this goes back
// through the pending photos and checks them again:
//   approved -> status becomes 'approved' and it joins the vote
//   rejected -> the photo file and its row are deleted
//   still can't reach Claude -> left as pending, tried again next round
//
// Photos are never auto-approved just because the check failed.

const path = require("path");
const db = require("../db");
const config = require("../config");
const { moderatePhoto, moderationEnabled } = require("./moderation");
const { currentChallengePrompt } = require("./challenges");
const { removeUpload } = require("./uploads");

const RETRY_EVERY_MS = 5 * 60 * 1000; // 5 minutes
const BATCH_SIZE = 10; // at most this many photos per round

const pendingPhotos = db.prepare(`
  SELECT submissions.id, submissions.photo_path, submissions.zone_id,
         submissions.challenge_index, zones.name AS zone_name
  FROM submissions
  JOIN zones ON zones.id = submissions.zone_id
  WHERE submissions.status = 'pending'
  ORDER BY submissions.created_at ASC
  LIMIT ?
`);
const approve = db.prepare("UPDATE submissions SET status = 'approved' WHERE id = ?");
const remove = db.prepare("DELETE FROM submissions WHERE id = ?");

let running = false;

async function checkPendingPhotos() {
  if (running) return; // the last round is still going
  running = true;
  try {
    // No key set (e.g. on your own computer): approve anything left pending.
    if (!moderationEnabled()) {
      db.prepare("UPDATE submissions SET status = 'approved' WHERE status = 'pending'").run();
      return;
    }

    for (const photo of pendingPhotos.all(BATCH_SIZE)) {
      const filePath = path.join(config.uploadDir, path.basename(photo.photo_path));
      // The challenge the photo was submitted for, not whatever is current now.
      const challenge = currentChallengePrompt(photo.zone_id, photo.challenge_index);
      const check = await moderatePhoto(filePath, photo.zone_name, challenge);

      if (check.verdict === "approved") {
        approve.run(photo.id);
      } else if (check.verdict === "rejected") {
        remove.run(photo.id);
        removeUpload(photo.photo_path);
        console.log(`Moderation removed pending photo ${photo.id}: ${check.reason}`);
      } else {
        break; // Claude still unreachable, so stop and try the rest next round
      }
    }
  } catch (err) {
    console.error("Pending photo check failed:", err);
  } finally {
    running = false;
  }
}

function startModerationQueue() {
  checkPendingPhotos(); // once at startup
  setInterval(checkPendingPhotos, RETRY_EVERY_MS);
}

module.exports = { startModerationQueue, checkPendingPhotos };
