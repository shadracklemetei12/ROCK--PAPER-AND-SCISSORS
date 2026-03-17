let userScore = 0;
let computerScore = 0;

let history = []; // for AI learning

const buttons = document.querySelectorAll(".choice");
const message = document.getElementById("message");

const userScoreDisplay = document.getElementById("userScore");
const computerScoreDisplay = document.getElementById("computerScore");

const userChoiceDisplay = document.getElementById("userChoice");
const computerChoiceDisplay = document.getElementById("computerChoice");

const resetBtn = document.getElementById("reset");

buttons.forEach(button => {

button.addEventListener("click", () => {

let userChoice = button.dataset.choice;

playGame(userChoice);

});

});

// 🧠 AI FUNCTION (Predict Player Pattern)
function getComputerChoice(){

if(history.length < 3){
return randomChoice();
}

// count most frequent user move
let counts = {rock:0, paper:0, scissors:0};

history.forEach(move => counts[move]++);

let predicted = Object.keys(counts).reduce((a,b)=>counts[a]>counts[b]?a:b);

// counter move
if(predicted === "rock") return "paper";
if(predicted === "paper") return "scissors";
if(predicted === "scissors") return "rock";

}

function randomChoice(){
let choices = ["rock","paper","scissors"];
return choices[Math.floor(Math.random()*3)];
}

// 🎮 GAME LOGIC
function playGame(userChoice){

history.push(userChoice);

message.textContent = "Computer thinking...";
message.className = "";

setTimeout(()=>{

let computerChoice = getComputerChoice();

userChoiceDisplay.textContent = userChoice;
computerChoiceDisplay.textContent = computerChoice;

if(userChoice === computerChoice){

message.textContent = "It's a Draw!";

}

else if(
userChoice === "rock" && computerChoice === "scissors" ||
userChoice === "paper" && computerChoice === "rock" ||
userChoice === "scissors" && computerChoice === "paper"
){

userScore++;
userScoreDisplay.textContent = userScore;

message.textContent = "You Win!";
message.classList.add("win");

}

else{

computerScore++;
computerScoreDisplay.textContent = computerScore;

message.textContent = "Computer Wins!";
message.classList.add("lose");

}

},1000);

}

// 🔁 RESET BUTTON
resetBtn.addEventListener("click", () => {

userScore = 0;
computerScore = 0;
history = [];

userScoreDisplay.textContent = 0;
computerScoreDisplay.textContent = 0;

userChoiceDisplay.textContent = "-";
computerChoiceDisplay.textContent = "-";

message.textContent = "Game Reset!";
message.className = "";

});