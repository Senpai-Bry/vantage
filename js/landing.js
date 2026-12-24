// js/landing.js
//
// The welcome screen for visitors who aren't logged in. It takes the feed's
// place until they sign up, log in, or tap "Just looking around".
// The words are in index.html; this file decides when it shows, and fills
// in the zone cards at the bottom.

const landingSignupBtn = document.getElementById("landing-signup");
const landingExploreBtn = document.getElementById("landing-explore");
const landingShots = document.getElementById("landing-shots");

// Remembers "Just looking around" until this browser tab is closed, so a
// refresh doesn't bring the landing back.
const SKIP_KEY = "vantage:skip-landing";
let landingSkipped = sessionStorage.getItem(SKIP_KEY) === "yes";

// ---------------------------------------------------------------------------
// 1. Showing and hiding it
// ---------------------------------------------------------------------------

function updateLanding() {
  const show = !Auth.isLoggedIn() && !landingSkipped;
  document.body.classList.toggle("view-landing", show);
}

landingSignupBtn.addEventListener("click", () => openAuthModal("signup"));

landingExploreBtn.addEventListener("click", () => {
  landingSkipped = true;
  sessionStorage.setItem(SKIP_KEY, "yes");
  updateLanding();
});

// auth.js announces this every time someone logs in or out.
document.addEventListener("vantage:auth-changed", updateLanding);

// ---------------------------------------------------------------------------
// 2. The zone cards at the bottom
// ---------------------------------------------------------------------------

// Most-voted turf first. Any spots left over go to open turf that has a
// landmark photo, so this never looks empty while the game is new.
function renderLandingShots() {
  const held = allZones()
    .filter((zone) => zone.leadingSubmission)
    .sort((a, b) => b.leadingSubmission.voteCount - a.leadingSubmission.voteCount);
  const open = allZones().filter((zone) => !zone.owner && zone.landmarkPhoto);

  const picks = [...held, ...open].slice(0, 4);
  landingShots.innerHTML = picks.map(cardHTML).join(""); // cardHTML is in feed.js
}

landingShots.addEventListener("click", (event) => {
  if (event.target.closest("a")) return; // photo credits and player names
  const card = event.target.closest(".zone-card");
  if (card) openPanel(card.dataset.zoneId);
});

document.addEventListener("vantage:zones-changed", renderLandingShots);

// ---------------------------------------------------------------------------
// 3. Start-up
// ---------------------------------------------------------------------------

updateLanding();
renderLandingShots();
