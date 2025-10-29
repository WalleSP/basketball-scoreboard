// Home buttons
const homeAddOne = document.getElementById("home-add-one");
const homeAddTwo = document.getElementById("home-add-two");
const homeAddThree = document.getElementById("home-add-three");

// Away buttons
const awayAddOne = document.getElementById("away-add-one");
const awayAddTwo = document.getElementById("away-add-two");
const awayAddThree = document.getElementById("away-add-three");

const homeScoreDisplay = document.getElementById("home-score-display");
const awayScoreDisplay = document.getElementById("away-score-display");

// Home and away numbers
let homeNumber = 0;
let awayNumber = 0;

// Event listeners
homeAddOne.addEventListener("click", addOneHome);
homeAddTwo.addEventListener("click", addTwoHome);
homeAddThree.addEventListener("click", addThreeHome);

awayAddOne.addEventListener("click", addOneAway);
awayAddTwo.addEventListener("click", addTwoAway);
awayAddThree.addEventListener("click", addThreeAway);

// Functions Home
function addOneHome() {
  homeNumber += 1;
  homeScoreDisplay.textContent = homeNumber;
  console.log("--------------------------");
  console.log("Home number: " + homeNumber);
  console.log("Away number: " + awayNumber);
}

function addTwoHome() {
  homeNumber += 2;
  homeScoreDisplay.textContent = homeNumber;
  console.log("--------------------------");
  console.log("Home number: " + homeNumber);
  console.log("Away number: " + awayNumber);
}

function addThreeHome() {
  homeNumber += 3;
  homeScoreDisplay.textContent = homeNumber;
  console.log("--------------------------");
  console.log("Home number: " + homeNumber);
  console.log("Away number: " + awayNumber);
}

// Functions Away
function addOneAway() {
  awayNumber += 1;
  awayScoreDisplay.textContent = awayNumber;
  console.log("--------------------------");
  console.log("Home number: " + homeNumber);
  console.log("Away number: " + awayNumber);
}

function addTwoAway() {
  awayNumber += 2;
  awayScoreDisplay.textContent = awayNumber;
  console.log("--------------------------");
  console.log("Home number: " + homeNumber);
  console.log("Away number: " + awayNumber);
}

function addThreeAway() {
  awayNumber += 3;
  awayScoreDisplay.textContent = awayNumber;
  console.log("--------------------------");
  console.log("Home number: " + homeNumber);
  console.log("Away number: " + awayNumber);
}
