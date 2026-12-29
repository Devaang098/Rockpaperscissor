let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

function getHumanChoice() {
  let userInput = prompt("Type rock, paper, or scissors:");
  return userInput ? userInput.toLowerCase() : "";
}

function playRound(human, computer) {
  if (human === computer) {
    console.log(`It's a tie! Both chose ${human}`);
    return;
  }

  if (
    (human === "rock" && computer === "scissors") ||
    (human === "paper" && computer === "rock") ||
    (human === "scissors" && computer === "paper")
  ) {
    humanScore = humanScore + 1;
    console.log(`You Win! ${human} beats ${computer}`);
  } else {
    computerScore = computerScore + 1;
    console.log(`You Lose! ${computer} beats ${human}`);
  }
}

function playGame() {
  console.log("Game Started! Playing 5 rounds...");

  for (let i = 1; i <= 5; i++) {
    console.log(`--- Round ${i} ---`);
    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();

    playRound(humanChoice, computerChoice);
    console.log(`Score: You ${humanScore} - ${computerScore} Computer`);
  }

  console.log("--- FINAL RESULT ---");
  if (humanScore > computerScore) {
    console.log("🏆 CONGRATULATIONS! You won the game!");
  } else if (computerScore > humanScore) {
    console.log("💀 The computer won the game!");
  } else {
    console.log("🤝 The game ended in a draw!");
  }
}

// Run the entire game
playGame();