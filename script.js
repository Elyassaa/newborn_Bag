const result = document.getElementById('result');
const message = document.getElementById('message');
const compScore = document.getElementById('compScore');
const userScore = document.getElementById('userScore');
const gameScore = document.getElementById('gameScore');


let gamePoints =0;
let userPoints = 0;
let compPoints = 0;

const buttons = document.querySelectorAll("button");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    // remove "selected" from all buttons
    buttons.forEach(b => b.classList.remove("selected"));

    // add "selected" to the clicked one
    btn.classList.add("selected");

    // play the game
    game(btn.dataset.move); // assume you add data-move="rock/paper/scissors" to buttons
  });
});

function game(value) {
  const randomNumber = Math.random();
  let computerMove;
  
  if (randomNumber < 1/3) {
      computerMove = 'rock';
    } else if (randomNumber < 2/3) {
        computerMove = 'paper';
    } else {
        computerMove = 'scissors';
    }
    
    let user = value;
  userWinsner(computerMove, user);
}

function userWinsner(computerMove, user) {
  let userWins;

  if (computerMove === user) {
    result.textContent = "It's a tie";
    message.textContent = `You: ${user}, Computer: ${computerMove}`;
    result.className = 'result';
      score(null);   // call score with null so nothing changes
    return;
  }

  if (computerMove === 'rock') {
    userWins = (user === 'paper');
  } else if (computerMove === 'paper') {
    userWins = (user === 'scissors');
  } else if (computerMove === 'scissors') {
    userWins = (user === 'rock');
  }

  if (userWins) {
    result.textContent = "Congratulations, You Win";
    result.className = 'result win';
  } else {
    result.textContent = "Oops!, You lose";
    result.className = 'result lose';
  }

  message.textContent = `You: ${user}, Computer: ${computerMove}`;
  score(userWins);
}

function score(userWins) {
  if (userPoints < 3 && compPoints < 3) {
    if (userWins) {
      userPoints++;
    } else {
      compPoints++;
    }
  } else {
    // reset scores after someone reaches 3
    if (userWins) {
      userPoints = 1;
      compPoints = 0;
      gamePoints++;

    } else {
      compPoints = 1;
      userPoints = 0;
      gamePoints++;
    }
  }

  gameScore.textContent = gamePoints;
  userScore.textContent = userPoints;
  compScore.textContent = compPoints;
}
