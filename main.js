function getComputerChoice(){
	const choices = ["rock", "paper", "scissors"];
	const randomIndex = Math.floor(Math.random() * choices.length);
	return choices[randomIndex];
}

function getHumanChoice(){
	let human = prompt("Enter the user Choice: ").toLowerCase();
	return human;
}

function playRound(humanChoice, computerChoice){
	if(humanChoice == computerChoice)
		return "Tie";

	if(
		(humanChoice == "rock" && computerChoice == "scissors") ||
		(humanChoice == "paper" && computerChoice == "rock") ||
		(humanChoice == "scissors" && computerChoice == "paper")
	){
		return "human";
	}
	else{
		return "computer";
	}
}

function playGame(){
	let computerScore = 0, humanScore = 0;

	for(let i = 1; i <= 5; i++){
		console.log(`Round ${i}`);

		const humanSelection = getHumanChoice();
		const computerSelection = getComputerChoice();

		let ans = playRound(humanSelection, computerSelection);

		if(ans == "human"){
			humanScore += 1;
			console.log(`You win this round! ${humanSelection} beats ${computerSelection}`);
		}
		else if(ans == "computer"){
			computerScore += 1;
			console.log(`You loose this round! ${computerSelection} beats ${humanSelection}`);
		}
		else{
			console.log("This round is a tie!");
		}

		console.log(`Score → You: ${humanScore}, Computer: ${computerScore}`);
	}

	 if (humanScore > computerScore) {
        console.log("🎉 You won the game!");
    } else if (computerScore > humanScore) {
        console.log("💻 Computer won the game!");
    } else {
        console.log("🤝 The game is a tie!");
    }
}

playGame();