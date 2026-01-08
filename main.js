let computerScore = 0, humanScore = 0;

function getComputerChoice(choices){
	const randomIndex = Math.floor(Math.random() * choices.length);
	return choices[randomIndex];
}

const choices = ["rock", "paper", "scissors"];
// const computerChoice = getComputerChoice(choices);
// console.log(computerChoice);

function getHumanChoice(){
	let human = prompt("Enter the user Choice: ").toLowerCase();
	return human;
}

// const humanChoice = getHumanChoice();
// console.log(human);

function playRound(computerChoice, humanChoice){
	if(humanChoice == computerChoice)
		return "It's a tie";

	if(
		(humanChoice == "rock" && computerChoice == "scissors") ||
		(humanChoice == "paper" && computerChoice == "rock") ||
		(humanChoice == "scissors" && computerChoice == "rock")
	){
		return `You win! ${humanChoice} beats ${computerChoice}`;
		humanScore += 1;
	}
	else{
		return `You loose! ${computerChoice} beats ${humanChoice}`;
		computerScore += 1;
	}
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice(choices);

playRound(humanSelection, computerSelection);