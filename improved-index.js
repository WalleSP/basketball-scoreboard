let homeNumber = 0;
let awayNumber = 0;

const homeScoreDisplay = document.getElementById("home-score-display");
const awayScoreDisplay = document.getElementById("away-score-display");

document.querySelectorAll("button").forEach((btn) => {
  const team = btn.closest(".home-container") ? "home" : "away";
  btn.addEventListener("click", () => {
    let points = parseInt(btn.dataset.points);
    addScore(team, points);
  });
});

// Improved function

function addScore(team, points) {
  if (team === "home") {
    homeNumber += points;
    homeScoreDisplay.textContent = homeNumber;
  } else if (team === "away") {
    awayNumber += points;
    awayScoreDisplay.textContent = awayNumber;
  }
  console.log("Home number: " + homeNumber);
  console.log("Away number: " + awayNumber);
  console.log("--------------------------");
}
