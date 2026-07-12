// Rock Paper Scissors game

console.log("Hello World");

// Pseudocode Practice for "getComputerChoice"
//
// Number assigned to "rock", "paper", and "scissors"
// Random number generated
// Return result

let humanScore = 0
let computerScore = 0

function getComputerChoice() {

    let i = Math.random()

    if (i <= .33) {
        return("rock");
        console.log("Rock");
    } else if (i > .33 && i <= .67) {
        return("paper");
        console.log("Paper");
    } else {
        return("scissors");
        console.log("Scissors");
    }
}

function getHumanChoice() {
    let playerInput = prompt("Let's play Rock, Paper, Scissors! Make Your Choice");
    return(playerInput.toLowerCase())
    console.log(playerInput);
}

// Logic to play a round in Pseudocode
// 1. Run function for Human Choice
// 2. Run function for Computer Choice
// 3. Compare the results to determine a round winner
//      - IF Human Choice is Rock && computer is Scissor Human wins; ELSE
//      - IF Human Choice is Paper && computer is Rock Human wins; ELSE
//      - IF Human Choice is Scissor && computer is Paper Human wins; ELSE

// 4. Increment the score of the winner

function playRound(humanChoice, computerChoice) {

    // Results Judging Logic
    if (humanChoice === "rock" && computerChoice === "paper") {
        console.log("You lose! Paper beats Rock.");
        computerScore += 1;
    } else if (humanChoice === "rock" && computerChoice === "scissors") {
        console.log("You win! Rock beats Scissors.");
        humanScore += 1 ;
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
        console.log("You lose! Scissors beats Paper.");
        computerScore += 1;
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        console.log("You win! Paper beats Rock.");
        humanScore += 1 ;
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
        console.log("You lose! Rock beats Scissors.");
        computerScore += 1;
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
        console.log("You win! Scissors beats Paper.");
        humanScore += 1 ;
    } else {
        console.log("Draw. Play again.")
    }

}
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);