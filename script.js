// PSEUDOCODE: Bilgisayar rastgele rock/paper/scissors seçer
function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3);
    if (choice === 0) return "rock";
    else if (choice === 1) return "paper";
    else return "scissors";
}



let humanScore = 0;
let computerScore = 0;

// Tek bir round oynanır
function playRound(humanChoice) {
    let computerChoice = getComputerChoice();
    
    // Bilgisayarın seçimini ekrana yazdır
    const computerDiv = document.getElementById("computer-choice");
    if (computerDiv) {
        computerDiv.textContent = `Computer Choice: ${computerChoice}`;
    }

    const winnerCombinations = {
        rock: "scissors",
        paper: "rock",
        scissors: "paper"
    };

    let resultMsg = "";

    if (humanChoice === computerChoice) {
        resultMsg = "It's a tie!";
    } else if (winnerCombinations[humanChoice] === computerChoice) {
        humanScore += 1;
        resultMsg = `You win this round! ${humanChoice} beats ${computerChoice}`;
    } else {
        computerScore += 1;
        resultMsg = `You lose this round! ${computerChoice} beats ${humanChoice}`;
    }

    // Skorları ve sonucu HTML üzerinde güncelle
    const humanScoreSpan = document.querySelector("#score div:nth-child(1) span");
    const computerScoreSpan = document.querySelector("#score div:nth-child(2) span");
    const resultDiv = document.getElementById("result");
    
    if (humanScoreSpan) humanScoreSpan.textContent = `Human Score: ${humanScore}`;
    if (computerScoreSpan) computerScoreSpan.textContent = `Computer Score: ${computerScore}`;
    if (resultDiv) resultDiv.textContent = resultMsg;
}

// Butonlara event listener ekleme
const buttons = document.querySelectorAll("#buttons button");
buttons.forEach(button => {
    button.addEventListener("click", (e) => {
        e.preventDefault(); // Sayfayı yenilemesini engelle
        const humanChoice = button.id; // rock, paper, veya scissors
        playRound(humanChoice);
    });
});