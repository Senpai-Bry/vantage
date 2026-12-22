// js/about.js
//
// The "About the creator" window. The words and links are in index.html;
// this file only opens and closes it.

const aboutModal = document.getElementById("about-modal");
const aboutClose = document.getElementById("about-modal-close");
let aboutOpener = null; // the button that opened it, so focus can go back

function openAbout() {
  aboutOpener = document.activeElement;
  closeAccountMenu(); // from auth.js, in case it was opened from that menu
  aboutModal.classList.remove("hidden");
  aboutClose.focus();
}

function closeAbout() {
  aboutModal.classList.add("hidden");
  // Take #about off the address, so a refresh doesn't open it again.
  if (location.hash === "#about") {
    history.replaceState(history.state, "", location.pathname + location.search);
  }
  if (aboutOpener) aboutOpener.focus();
}

for (const button of document.querySelectorAll("[data-open-about]")) {
  button.addEventListener("click", openAbout);
}
aboutClose.addEventListener("click", closeAbout);

// Clicking the dark backdrop (but not the window itself) closes it.
aboutModal.addEventListener("click", (event) => {
  if (event.target === aboutModal) closeAbout();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !aboutModal.classList.contains("hidden")) closeAbout();
});

// vantageturf.com/#about opens it straight away.
if (location.hash === "#about") openAbout();
