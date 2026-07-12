// Rock Paper Scissors game

console.log("Hello World");

// Pseudocode Practice for "getComputerChoice"
//
// Number assigned to "rock", "paper", and "scissors"
// Random number generated
// Return result

    let humanScore = 0;
    let computerScore = 0;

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
        computerScore += 1;
        console.log("You lose! Paper beats Rock. Score -> You: " + humanScore + " AI: " + computerScore);
        alert("You lose! Paper beats Rock.\n\nScore -> You: " + humanScore + " AI: " + computerScore);
        
    } else if (humanChoice === "rock" && computerChoice === "scissors") {
        humanScore += 1 ;
        console.log("You win! Rock beats Scissors. Score -> You: " + humanScore + " AI: " + computerScore);
        alert("You win! Rock beats Scissors.\n\nScore -> You: " + humanScore + " AI: " + computerScore);
        
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
        computerScore += 1;
        console.log("You lose! Scissors beats Paper. Score -> You: " + humanScore + " AI: " + computerScore);
        alert("You lose! Scissors beats Paper.\n\nScore -> You: " + humanScore + " AI: " + computerScore);
        
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        humanScore += 1 ;
        console.log("You win! Paper beats Rock. Score -> You: " + humanScore + " AI: " + computerScore);
        alert("You win! Paper beats Rock.\n\nScore -> You: " + humanScore + " AI: " + computerScore);
        
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
        computerScore += 1;
        console.log("You lose! Rock beats Scissors. Score -> You: " + humanScore + " AI: " + computerScore);
        alert("You lose! Rock beats Scissors.\n\nScore -> You: " + humanScore + " AI: " + computerScore);
        
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
        humanScore += 1 ;
        console.log("You win! Scissors beats Paper. Score -> You: " + humanScore + " AI: " + computerScore);
        alert("You win! Scissors beats Paper.\n\nScore -> You: " + humanScore + " AI: " + computerScore);
        
    } else {
        console.log("Draw. Play again. Score -> You: " + humanScore + " AI: " + computerScore);
        alert("Draw. Play again.\n\nScore -> You: " + humanScore + " AI: " + computerScore);
    }

}

function playGame() {

    humanScore = 0;
    computerScore = 0;

    alert("Time to play Rock Paper Scissors");
    alert ("ROUND ONE");
    const humanSelectionFirstRound = getHumanChoice();
    const computerSelectionFirstRound = getComputerChoice();
    playRound(humanSelectionFirstRound, computerSelectionFirstRound);
    
    alert ("ROUND TWO");
    const humanSelectionSecondRound = getHumanChoice();
    const computerSelectionSecondRound = getComputerChoice();
    playRound(humanSelectionSecondRound, computerSelectionSecondRound);
    
    alert ("ROUND THREE");
    const humanSelectionThirdRound = getHumanChoice();
    const computerSelectionThirdRound = getComputerChoice();
    playRound(humanSelectionThirdRound, computerSelectionThirdRound);
    
    alert ("ROUND FOUR");
    const humanSelectionFourthRound = getHumanChoice();
    const computerSelectionFourthRound = getComputerChoice();
    playRound(humanSelectionFourthRound, computerSelectionFourthRound);
    
    alert ("ROUND FIVE");
    const humanSelectionFifthRound = getHumanChoice();
    const computerSelectionFifthRound = getComputerChoice();
    playRound(humanSelectionFifthRound, computerSelectionFifthRound);

    if (humanScore > computerScore) {
        alert("You win the Game! You beat the odds...and the AI!\n\nScore -> You: " + humanScore + " AI: " + computerScore)
    } else if (humanScore < computerScore) {
        alert("You lose the Game! Don't let the machine get you down :(\n\nScore -> You: " + humanScore + " AI: " + computerScore)
    } else {
        alert("Well, well, well. Looks like you're as smart a fifth grader...\n\nScore -> You: " + humanScore + " AI: " + computerScore)
    }
}

playGame();