function getComputerChoice() {
    const randomNum = Math.floor(Math.random() * 3);
    if (randomNum === 0) return "rock";
    else if (randomNum === 1) return "paper";
    else return "scissors";
}

function getUserChoice() {
    let choice;
    do{
        choice = prompt("Enter rock, paper, or scissors:");
        if(choice !== null){
            choice = choice.trim().toLowerCase();
        }
    }while(choice !== "rock" && choice !== "paper" && choice !== "scissors");
    return choice;
}

function playRound(human, computer) {
    if (human === computer) {
        console.log("It's a tie!");
        return "tie";
    } else if (
        (human === "rock" && computer === "scissors") ||
        (human === "paper" && computer === "rock") ||
        (human === "scissors" && computer === "paper")
    ) {
        console.log(`You win! ${human} beats ${computer}`);
        return "human";
    } else {
        console.log(`You lose! ${computer} beats ${human}`);
        return "computer";
    }
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    for (let i = 1; i <= 5; i++) {
        console.log(`\nRound ${i}`);
        const human = getUserChoice();
        const computer = getComputerChoice();
        const result = playRound(human, computer);

        if (result === "human") {
            humanScore++;
        } else if (result === "computer") {
            computerScore++;
        }

        console.log(`Score => You: ${humanScore}, Computer: ${computerScore}`);
    }

    console.log("\nFinal Result:");
    if (humanScore > computerScore) {
        console.log("🎉 You win the game!");
    } else if (computerScore > humanScore) {
        console.log("💻 Computer wins the game!");
    } else {
        console.log("🤝 It's a tie game!");
    }
}

playGame();
