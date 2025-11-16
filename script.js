function getComputerChoice() {
  number = Math.random();

  if (number <= 0.33) {
    return "rock";
  } else if (number > 0.33 && number <= 0.66) {
    return "paper";
  } else if (number > 0.66 && number <= 1) {
    return "scissors";
  }
}

function getHumanChoice() {
  return e.target.id;
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
  console.log();
  if (
    (computerChoice === "rock" && humanChoice === "paper") ||
    (computerChoice === "paper" && humanChoice === "scissors") ||
    (computerChoice === "scissors" && humanChoice === "rock")
  ) {
    div[0].textContent =
      "The computer picked: " +
      computerChoice +
      ". You win! " +
      humanChoice +
      " beats " +
      computerChoice;
    humanScore += 1;
  } else if (computerChoice === humanChoice) {
    div[0].textContent = "The computer picked: " + computerChoice + ". Draw";
  } else {
    div[0].textContent =
      "The computer picked: " +
      computerChoice +
      ". You lose! " +
      computerChoice +
      " beats " +
      humanChoice;
    computerScore += 1;
  }

  div[1].textContent =
    " Current score: \nHuman score: " +
    humanScore +
    " \nComputer score: " +
    computerScore;

  if (humanScore == 5) {
    div[2].textContent = "You Win!";
    buttons.forEach((button) => {
      button.disabled = true;
    });
  } else if (computerScore == 5) {
    div[2].textContent = "You Lose!";
    buttons.forEach((button) => {
      button.disabled = true;
    });
  }
}

buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
  button.addEventListener("click", function (e) {
    console.log(e.target.id);
    playRound(e.target.id, getComputerChoice());
  });
});

div = document.querySelectorAll("div");
