let computerScore = 0, humanScore = 0;

function getComputerChoice(){
	const choices = ["rock", "paper", "scissors"];
	const randomIndex = Math.floor(Math.random() * choices.length);
	return choices[randomIndex];
}

const resultDiv = document.querySelector("#result");
const scoreDiv = document.querySelector("#score");

function playRound(humanChoice, computerChoice){
	if(humanChoice === computerChoice){
		resultDiv.textContent = "It's a tie";
		return ;
	}

	if(
		(humanChoice === "rock" && computerChoice === "scissors") ||
		(humanChoice === "paper" && computerChoice === "rock") ||
		(humanChoice === "scissors" && computerChoice === "paper")
	){
		humanScore++;
		resultDiv.textContent = `You win! ${humanChoice} beats ${computerChoice}`;
	}
	else{
		computerScore++;
		resultDiv.textContent = `You lose! ${computerChoice} beats ${humanChoice}`;
	}

	scoreDiv.textContent = `Score -> You:${humanScore}, | Computer:${computerScore}`;

	checkWin();
}

const rock = document.querySelector("#rock");
const paper = document.querySelector("#paper");
const scissors = document.querySelector("#scissors");

rock.addEventListener("click",  () => {
	playRound("rock", getComputerChoice());
});
paper.addEventListener("click",  () => {
	playRound("paper", getComputerChoice());
});
scissors.addEventListener("click",  () => {
	playRound("scissors", getComputerChoice());
});

function checkWin(){
	if(humanScore == 5 || computerScore == 5){
		if(humanScore > computerScore){
			resultDiv.textContent = "You won the game";
		}
		else{
			resultDiv.textContent = "Computer won the game";
		}
		disableButtons();
	}
}

function disableButtons(){
	document.querySelector("#rock").disabled = true;
	document.querySelector("#paper").disabled = true;
	document.querySelector("#scissors").disabled = true;
}