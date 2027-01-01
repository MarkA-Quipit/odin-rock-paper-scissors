let btnRock = document.querySelector("#playRock");
let btnPaper = document.querySelector("#playPaper");
let btnScissors = document.querySelector("#playScissors");

// Global Variable Scope for Scores
let hScore = 0;
let cScore = 0;

btnRock.addEventListener('click', () => playRound("rock", getComputerChoice()));
btnPaper.addEventListener('click', () => playRound("paper", getComputerChoice()));
btnScissors.addEventListener('click', () => playRound("scissors", getComputerChoice()));

// Computer Answer Randomizer 
function getComputerChoice() {
    let randomChoice = Math.round(Math.random() * 100) / 100;

    if (randomChoice > 0 && randomChoice < 0.33) {
        return "rock";
    } else if (randomChoice > 0.34 && randomChoice < 0.66) {
        return "paper";
    } else {
        return "scissors";
    }
}

// Single Round
function playRound(humanChoice, computerChoice) {
    const humanScore = document.querySelector("#humanScore");
    const compScore = document.querySelector("#compScore");

    if (humanChoice === computerChoice) {
        alert("Both " + humanChoice + ", Tie!");
    } else if (humanChoice == "rock" && computerChoice == "paper") {
        cScore++;
        compScore.textContent = `Computer: ${cScore}`;
        alert("You lose! Paper beats Rock");
    } else if (humanChoice == "rock" && computerChoice == "scissors") {
        hScore++;
        humanScore.textContent = `Human: ${hScore}`;
        alert("You win! Rock beats Scissors");
    } else if (humanChoice == "paper" && computerChoice == "scissors") {
        cScore++;
        compScore.textContent = `Computer: ${cScore}`;
        alert("You lose! Scissors beats Paper");
    } else if (humanChoice == "paper" && computerChoice == "rock") {
        hScore++;
        humanScore.textContent = `Human: ${hScore}`;
        alert("You win! Paper beats Rock");
    } else if (humanChoice == "scissors" && computerChoice == "rock") {
        cScore++;
        compScore.textContent = `Computer: ${cScore}`;
        alert("You lose! Rock beats Scissors");
    } else if (humanChoice == "scissors" && computerChoice == "paper") {
        hScore++;
        humanScore.textContent = `Human: ${hScore}`;
        alert("You win! Scissors beats Paper");
    }
}