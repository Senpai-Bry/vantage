// js/home.js
//
// Going home. Anything with data-home (the logo and the Home link) takes you
// back to the start without reloading the page:
//   - logged out: the landing page
//   - logged in:  the explore feed, scrolled to the top, showing every zone

function goHome() {
  // On a profile page? Put the address back to "/" and close it.
  if (location.pathname !== "/") {
    history.pushState(null, "", "/");
    closeProfile(); // profile.js
  }

  // Close whatever is open on top.
  if (activeZoneId) closePanel(); // app.js
  closeLeaderboard(); // leaderboard.js
  setView("list"); // feed.js: phones go from the map back to the list

  // Reset the feed.
  feedFilter = "all";
  feedStatus.textContent = "";
  renderFeed();
  document.getElementById("feed").scrollTop = 0;

  // Undo "Just looking around", so visitors get the landing page back.
  landingSkipped = false;
  sessionStorage.removeItem(SKIP_KEY);
  updateLanding(); // landing.js
  document.getElementById("landing").scrollTop = 0;
}

for (const link of document.querySelectorAll("[data-home]")) {
  link.addEventListener("click", (event) => {
    // Ctrl/Cmd/Shift-click still opens a new tab, like a normal link.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    goHome();
  });
}
