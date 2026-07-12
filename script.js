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
        console.log("Rock");
    } else if (i > .33 && i <= .67) {
        console.log("Paper");
    } else {
        console.log("Scissors");
    }
}

function getHumanChoice() {
    let humanChoice = prompt("Let's play Rock, Paper, Scissors! Make Your Choice");
    console.log(humanChoice);
}