// server/lib/moderation.js
//
// AI moderation for photo submissions. Before a photo can enter the
// community vote, Claude looks at it and checks two things:
//   1. Is it safe? (no nudity, gore, hate symbols, or someone's private
//      info like a readable license plate or a close-up of a stranger's face)
//   2. Is it on topic? (a real photo that actually answers the zone's
//      current challenge, not a meme, screenshot or random selfie)
//
// The answer is one of three:
//   { verdict: "approved" }                     -> goes straight into the vote
//   { verdict: "rejected", reason: "..." }      -> photo is deleted, player sees the reason
//   { verdict: "pending" }                      -> Claude couldn't be reached; saved as
//                                                  pending and checked again later
//
// If ANTHROPIC_API_KEY isn't set (or MODERATION=off), every photo is
// approved right away, so the app still works on your own computer without
// a key.

const sharp = require("sharp");
const config = require("../config");

const API_URL = "https://api.anthropic.com/v1/messages";

// Plain-English rules Claude follows. Kept in one place so it's easy to
// tweak what counts as "on topic" or "safe" later.
const RULES = `You are the photo moderator for Vantage, a street-photography game.
Players claim a city zone by submitting a photo that answers the zone's challenge.
Other players then vote on the photos.

Reject the photo if ANY of these are true:
- Nudity, sexual content, gore, violence, drugs, or hate symbols
- It shows someone's private info clearly: a readable license plate, house number
  with a recognizable home, documents, or a screen with personal details
- It is a close-up of a stranger's face used to mock or target them
- It is not a real photograph (a screenshot, meme, drawing, text image, or a photo of a screen)
- It clearly has nothing to do with the challenge

Approve everything else. Street photography is supposed to be creative, so give
loose or artistic interpretations of the challenge the benefit of the doubt.
People appearing naturally in a street scene are fine.

Reply with ONLY a JSON object, no other text:
{"approved": true}
or
{"approved": false, "reason": "<one short, friendly sentence the player will see>"}`;

function moderationEnabled() {
  return config.moderationEnabled && Boolean(config.anthropicApiKey);
}

// Makes a small copy of the photo just for the check. Claude doesn't need
// full resolution to spot a problem, and a smaller image costs less.
async function smallJpegBase64(filePath) {
  const buffer = await sharp(filePath)
    .resize({ width: 1024, height: 1024, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 80 })
    .toBuffer();
  return buffer.toString("base64");
}

// Pulls the JSON object out of Claude's reply, even if it added extra text
// around it by mistake.
function readVerdict(text) {
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try {
    const parsed = JSON.parse(match[0]);
    if (typeof parsed.approved !== "boolean") return null;
    return parsed;
  } catch (_) {
    return null;
  }
}

// filePath: the cleaned photo on disk.
// zoneName / challenge: what the photo is supposed to answer.
async function moderatePhoto(filePath, zoneName, challenge) {
  if (!moderationEnabled()) return { verdict: "approved" };

  try {
    const image = await smallJpegBase64(filePath);

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": config.anthropicApiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: config.moderationModel,
        max_tokens: 200,
        system: RULES,
        messages: [
          {
            role: "user",
            content: [
              { type: "image", source: { type: "base64", media_type: "image/jpeg", data: image } },
              {
                type: "text",
                text: `Zone: ${zoneName}\nChallenge: ${challenge || "(no challenge set, just check it's safe and a real photo)"}`,
              },
            ],
          },
        ],
      }),
      // Don't leave the player waiting forever if the API is slow.
      signal: AbortSignal.timeout(25000),
    });

    if (!response.ok) {
      console.error(`Moderation API error ${response.status}:`, await response.text());
      return { verdict: "pending" };
    }

    const data = await response.json();
    const text = (data.content || []).map((block) => block.text || "").join("");
    const result = readVerdict(text);
    if (!result) {
      console.error("Moderation reply wasn't valid JSON:", text);
      return { verdict: "pending" };
    }

    if (result.approved) return { verdict: "approved" };
    return {
      verdict: "rejected",
      reason: String(result.reason || "This photo doesn't fit Vantage's rules.").slice(0, 300),
    };
  } catch (err) {
    // Network trouble, timeout, unreadable file... try again later.
    console.error("Moderation check failed:", err.message);
    return { verdict: "pending" };
  }
}

module.exports = { moderatePhoto, moderationEnabled };
