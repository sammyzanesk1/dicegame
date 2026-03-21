



let dice = document.getElementById("image");

// let randomDices = [randomDice1, randomDice2, randomDice3, randomDice4, randomDice5, randomDice6];

const holdScore = document.getElementById("hold");
const rollDice = document.getElementById("play");
const startGame = document.getElementById("start");

const player1Box = document.getElementById("box-1");
const player2Box = document.getElementById("box-2");

const player1 = document.getElementById("player-1");
const player2 = document.getElementById("player-2");




const player1currentScore = document.getElementById("player1-currentscore");
const player2currentScore = document.getElementById("player2-currentscore");
console.log(player1currentScore)


const player1TotalScore = document.getElementById("player1score");
const player2TotalScore = document.getElementById("player2score");

const current1 = document.querySelector(".current1");
const current2 = document.querySelector(".current2");




let activePlayer = 1;

let player1TotalPoints = 0;

let player2TotalPoints = 0;

//handles winning event
const winner = (random) => {
  if (player1TotalPoints >= 20) {
    console.log("winner: player 1")
    rollDice.disabled = true;
    holdScore.disabled = true;
    player1Box.style.backgroundColor = "black";
    player2Box.style.backgroundColor = "#c08793";
    player1.style.color = "white";
    player1.innerText = "P1 WINS😇😇😇";
    player2.innerText = "P2 LOST😭😭😭";
    current1.innerText = "WINNER  🎉"
    current2.innerText = "LOSER  🎉"
    player1currentScore.innerText = player1TotalPoints;
    player2currentScore.innerText = player2TotalPoints;
    
    console.log(current1, current2)
  } else if (player2TotalPoints >= 20) {
    console.log("winner: player 2")
    rollDice.disabled = true;
    holdScore.disabled = true;
    player2Box.style.backgroundColor = "black";
    player1Box.style.backgroundColor = "#c08793";
    player2.style.color = "white";
    player2.innerText = "P2 WINS😇😇😇";
    player1.innerText = "P1 LOST😭😭😭";
    player1currentScore.innerText = Number(player1currentScore.innerText) + random;
    player2currentScore.innerText = Number(player1currentScore.innerText) + random;
    current1.innerText = "LOSER  🎉"
    current2.innerText = "WINNER  🎉"
  } else {
    console.log("no winner", player1TotalPoints, player2TotalPoints)
    return``
  }
}

function randomFunc() {
  const randomNumber = Math.floor(Math.random() * 6 + 1);
  return randomNumber;
}


//handle players dice roll
function roll() {
  const random = randomFunc()
  console.log(random);
  dice.src = `./images/dice${random}.png`;
  activePlayerFunc(random);
}

//handle players hold
function hold() {
  if (activePlayer === 1) {
    player1TotalPoints += Number(player1currentScore.innerText);
    player1TotalScore.innerText = player1TotalPoints;
    player1currentScore.innerText = 0;
    activePlayer = 2;
    player1Box.style.backgroundColor = "#c08793";
    player2Box.style.backgroundColor = "pink";
    winner(randomFunc());
  } else {
    player2Box.style.backgroundColor = "#c08793";
    player1Box.style.backgroundColor = "pink";
    player2TotalPoints += Number(player2currentScore.innerText);
    player2TotalScore.innerText = player2TotalPoints;
    player2currentScore.innerText = 0;
    activePlayer = 1;
    winner(randomFunc());
  }
}

function activePlayerFunc(random) {
  if (activePlayer === 1) {
    if (random > 1) {
      player1currentScore.innerText = Number(player1currentScore.innerText) + random;
    } else {
      player1Box.style.backgroundColor = "#c08793";
      player2Box.style.backgroundColor = "pink";
      player1currentScore.innerText = 0;
      activePlayer = 2;
    }
  } else {
    player2Box.style.backgroundColor = "pink";
    if (random > 1) {
      player2currentScore.innerText = Number(player2currentScore.innerText) + random;
    } else {
      player2Box.style.backgroundColor = "#c08793";
      player1Box.style.backgroundColor = "pink";
      player2currentScore.innerText = 0;
      activePlayer = 1;
    }
  }
}



function start() {
  console.log("start game")
  activePlayer = 1;
  player1TotalScore.innerText = 0;
  player2TotalScore.innerText = 0;
  player1currentScore.innerText = 0;
  player2currentScore.innerText = 0;

  dice.src = "./images/diceUnknown.png"


  activePlayer = 1;

  player1TotalPoints = 0;

  player2TotalPoints = 0;

  player1.innerText = "PLAYER 1";
  player2.innerText = "PLAYER 2";

  player1.style.color ="black";
  player2.style.color ="black";
  
  player1Box.style.backgroundColor = "pink";
  player2Box.style.backgroundColor = "#c08793";

  rollDice.disabled = false;
  holdScore.disabled = false;


  current1.innerText = "CURRENT SCORE"
  current2.innerText = "CURRENT SCORE"
}




rollDice.addEventListener("click", roll)

holdScore.addEventListener("click", hold)

startGame.addEventListener("click", start)
start();


