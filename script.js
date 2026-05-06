// PSEUDOCODE: Bilgisayar rastgele rock/paper/scissors seçer
function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3);
    if (choice === 0) return "rock";
    else if (choice === 1) return "paper";
    else return "scissors";
}

// PSEUDOCODE: Kullanıcıdan input al, lowercase yap ve döndür
function getUserChoice() {
    let userChoice = prompt("What is your choice: rock, paper, scissors?");
    return userChoice.toLowerCase();
}

// PSEUDOCODE: Skor değişkenleri global olarak tanımlanır
let humanScore = 0;
let computerScore = 0;

// PSEUDOCODE: Tek bir round oynanır
//   - Bilgisayar ve kullanıcı seçimlerini al
//   - Berabere mi? → mesaj döndür
//   - Kullanıcı mı kazandı? → humanScore artır, mesaj döndür
//   - Bilgisayar mı kazandı? → computerScore artır, mesaj döndür
function playRound() {
    let computerChoice = getComputerChoice();
    let humanChoice = getUserChoice();

    const winnerCombinations = {
        rock: "scissors",
        paper: "rock",
        scissors: "paper"
    };

    if (humanChoice === computerChoice) {
        console.log("It's a tie!");                                         // ← DÜZELTİLDİ: return yerine console.log
    } else if (winnerCombinations[humanChoice] === computerChoice) {
        humanScore += 1;
        console.log(`You win this round! ${humanChoice} beats ${computerChoice}`);  // ← DÜZELTİLDİ
    } else {
        computerScore += 1;
        console.log(`You lose this round! ${computerChoice} beats ${humanChoice}`); // ← DÜZELTİLDİ
    }
}

// PSEUDOCODE: 5 kez playRound() çağır
//   - Döngü bittikten sonra skorları karşılaştır
//   - humanScore > computerScore → oyuncu kazandı
//   - computerScore > humanScore → bilgisayar kazandı
//   - Eşitse → berabere
function playGame() {
    for (let i = 0; i < 5; i++) {    // ← DÜZELTİLDİ: "let i" eksikti, i=5'ten başlamak yerine i=0'dan başla
        playRound();
    }

    console.log(`\nFinal Score → You: ${humanScore} | Computer: ${computerScore}`);

    if (humanScore > computerScore) {
        console.log("YOU BEAT THE COMPUTER!!!");
    } else if (computerScore > humanScore) {
        console.log("AI WILL CONTROL THE WORLD :(");
    } else {
        console.log("It's a draw!");   // ← DÜZELTİLDİ: "You are a computer" mantıksızdı
    }
}

playGame();