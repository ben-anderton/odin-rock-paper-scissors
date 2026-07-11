// Rock Paper Scissors game

console.log("Hello World");

// Pseudocode Practice for "getComputerChoice"
//
// Number assigned to "rock", "paper", and "scissors"
// Random number generated
// Return result

function getComputerChoice() {
    let result = "none"

    Math.random(choice)
    if (choice <= .33) {
        result = "Rock";
    } else if (choice > .33 && choice <= .67) {
        result = "Paper";
    } else {
        result = "Scissors";
    }

    console.log(result)
}