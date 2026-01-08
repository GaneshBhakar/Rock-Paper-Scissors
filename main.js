function getComputerChoice(choices){
	const randomIndex = Math.floor(Math.random() * choices.length);
	return choices[randomIndex];
}

const choices = ["rock", "paper", "scissors"];
const computerChoice = getComputerChoice(choices);
console.log(computerChoice);

function getHumanChoice(){
	let humanChoice = prompt("Enter the user Choice: ").toLowerCase();
	return humanChoice;
}

const human = getHumanChoice();
console.log(human);