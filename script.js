// Rock Paper Scissors game

console.log("Hello World");

// Pseudocode Practice for "getComputerChoice"
//
// Number assigned to "rock", "paper", and "scissors"
// Random number generated
// Return result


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
        alert("You lose! Paper beats Rock.");
        computerScore += 1;
    } else if (humanChoice === "rock" && computerChoice === "scissors") {
        console.log("You win! Rock beats Scissors.");
        alert("You win! Rock beats Scissors.");
        humanScore += 1 ;
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
        console.log("You lose! Scissors beats Paper.");
        alert("You lose! Scissors beats Paper.");
        computerScore += 1;
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        console.log("You win! Paper beats Rock.");
        alert("You win! Paper beats Rock.");
        humanScore += 1 ;
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
        console.log("You lose! Rock beats Scissors.");
        alert("You lose! Rock beats Scissors.");
        computerScore += 1;
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
        console.log("You win! Scissors beats Paper.");
        alert("You win! Scissors beats Paper.");
        humanScore += 1 ;
    } else {
        console.log("Draw. Play again.");
        alert("Draw. Play again.");
    }

}

    let humanScore = 0;
    let computerScore = 0;

function playGame() {

    humanScore = 0;
    computerScore = 0;

    const humanSelectionFirstRound = getHumanChoice();
    const computerSelectionFirstRound = getComputerChoice();
    playRound(humanSelectionFirstRound, computerSelectionFirstRound);
    
    const humanSelectionSecondRound = getHumanChoice();
    const computerSelectionSecondRound = getComputerChoice();
    playRound(humanSelectionSecondRound, computerSelectionSecondRound);
    
    const humanSelectionThirdRound = getHumanChoice();
    const computerSelectionThirdRound = getComputerChoice();
    playRound(humanSelectionThirdRound, computerSelectionThirdRound);
    
    const humanSelectionFourthRound = getHumanChoice();
    const computerSelectionFourthRound = getComputerChoice();
    playRound(humanSelectionFourthRound, computerSelectionFourthRound);
    
    const humanSelectionFifthRound = getHumanChoice();
    const computerSelectionFifthRound = getComputerChoice();
    playRound(humanSelectionFifthRound, computerSelectionFifthRound);

    if (humanScore > computerScore) {
        alert("You win the Game! You beat the odds...and the AI!")
    } else if (humanScore < computerScore) {
        alert("You lose the Game! Don't let the machine get you down :(")
    } else {
        alert("Well, well, well. Looks like you're as smart a fifth grader...")
    }
}

playGame();