function getComputerChoice(){
    number = Math.random();
    scaledNumber = number * 100;
    let roundedNumber = Math.round(scaledNumber);
    let finalNumber = roundedNumber / 100;
    if(number <= 0.33){
        return "rock";
    } else if(number >= 0.34 && number <= 0.66){
        return "paper";
    } else if(number >= 0.67 && number <= 1){
        return "scissors";
    }
}

function getHumanChoice(){
    let choice = prompt("Choose rock, paper or scissors.");
    let lowerCaseChoice = choice.toLowerCase()
    return lowerCaseChoice;
}

function playGame(){
    let humanScore = 0;
    let computerScore = 0;
    function playRound(humanChoice, computerChoice){
        console.log("The computer picked: " + computerChoice)
        if((computerChoice === "rock" && humanChoice === "paper") || (computerChoice === "paper" && humanChoice === "scissors") || (computerChoice === "scissors" && humanChoice === "rock")){
            console.log("You win! " + humanChoice + " beats " + computerChoice);
            humanScore += 1;
        } else {
            console.log("You lose! " + computerChoice + " beats " + humanChoice);
            computerScore += 1;
        }

        console.log("Current score: \nHuman score: " + humanScore + "\nComputer score: " + computerScore);
    }

    for(let i = 0; i < 5; i++){
        playRound(getHumanChoice(), getComputerChoice());
    }
}

playGame()