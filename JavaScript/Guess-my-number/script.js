'use strict';

// document.querySelector('.message').textContent;

// document.querySelector('.message').textContent = 'Correct Number!';

// document.querySelector('.number').textContent = 13;

// document.querySelector('.score').textContent = 10;

// document.querySelector('.guess').value = 23;

//Handling click events - eventlistener

let secretNumber = Math.trunc(Math.random() * 20) + 1; // Generates a random number between 1 and 20  
let score = 20;
let highscore = 0;

document.querySelector('.check').addEventListener('click', function(){

  const guess = Number(document.querySelector('.guess').value);
  console.log(guess);


  if(!guess){ //when there is no input or guess is 0
    document.querySelector('.message').textContent = 'No number!';
  } else if(guess === secretNumber){//when player wins
    document.querySelector('.message').textContent = 'Correct Number!';
    document.querySelector('.number').textContent = secretNumber;
    document.querySelector('body').style.backgroundColor = '#60b347';
    document.querySelector('.number').style.width = '30rem';
    if(score > highscore){
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }

  } else if(guess !== secretNumber){ //when guess is wrong
    if(score > 1){
      document.querySelector('.message').textContent = guess > secretNumber ? 'Too high!' : 'Too low!';
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      document.querySelector('.message').textContent = 'You lost the game!';
      document.querySelector('.score').textContent = 0;
    }
  }
  
  // else if(guess > secretNumber){//when guess is too high
  //   if(score > 1){
  //     document.querySelector('.message').textContent = 'Too high!';
  //     score--;
  //     document.querySelector('.score').textContent = score;
  //   } else {
  //     document.querySelector('.message').textContent = 'You lost the game!';
  //     document.querySelector('.score').textContent = 0;
  //   }
        
  // } else if(guess < secretNumber){//when guess is too low
  //   if(score > 1){
  //     document.querySelector('.message').textContent = 'Too low!';
  //     score--;
  //     document.querySelector('.score').textContent = score;
  //   } else {
  //     document.querySelector('.message').textContent = 'You lost the game!';
  //     document.querySelector('.score').textContent = 0;
  //   }
  // }
});

//Coding Challenge 1

document.querySelector('.again').addEventListener('click', function(){
  score=20;
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  document.querySelector('.score').textContent = score;
  document.querySelector('.message').textContent = 'Start guessing...';
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.number').style.width = '15rem';
  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value = '';
});