// Rock Paper Scissors game

console.log("Hello World");

// Pseudocode Practice for "getComputerChoice"
//
// Number assigned to "rock", "paper", and "scissors"
// Random number generated
// Return result

function getComputerChoice() {
    let computerChoice = "none";

    Math.random(choice)
    if (choice <= .33) {
        computerChoice = "Rock";
    } else if (choice > .33 && choice <= .67) {
        computerChoice = "Paper";
    } else {
        computerChoice = "Scissors";
    }

    return(computerChoice);
}

console.log (computerChoice);