
function pickComputerMove(){

    const randomNumber = Math.random();

        let computerMove = '';

        if (randomNumber >= 0 && randomNumber < 1/3){
        computerMove = 'rock';
        } 
        else if (randomNumber >= 1/3 && randomNumber < 2/3){
        computerMove = 'paper';
        }
        else if (randomNumber >= 2/3 && randomNumber< 1){
        computerMove = 'scissors';
        }

    return computerMove;
}

       let score = JSON.parse(localStorage.getItem('score')) || {
            Wins: 0,
            Losses: 0,
            Ties: 0
        };
           updateScoreElement();
          
    //    if (!score){
    //     score = {
    //         Wins: 0,
    //         Losses: 0,
    //         Ties: 0
    //     }
    //    }

      let isAutoPlaying = false;
      let intervalId;

      function autoplay(){
        if (!isAutoPlaying){
            intervalId = setInterval(() => {
             const playerMove = pickComputerMove();
             playGame(playerMove);
             }, 1000);
            isAutoPlaying = true;
        } else{
            clearInterval(intervalId);
            isAutoPlaying = false;
        }
      }


      document.querySelector('.js-rock-button').addEventListener('click', () => {
        playGame('rock');
      });

       document.querySelector('.js-paper-button').addEventListener('click', () => {
        playGame('paper');
      });

       document.querySelector('.js-scissors-button').addEventListener('click', () => {
        playGame('scissors');
      });


      document.body.addEventListener('keydown', (event) => {
        if (event.key === 'r'){
            playGame('rock');
            console.log('You pressed the "r" key.');
        }
        else if (event.key === 'p'){
            playGame('paper');
            console.log('You pressed the "p" key.');
        }
        else if (event.key === 's'){
            playGame('scissors');
            console.log('You pressed the "s" key.');
        }
        else if (event.key === 'R' && event.shiftKey) {
            score.Wins = 0;
            score.Losses = 0;
            score.Ties = 0;
            localStorage.removeItem('score');
            updateScoreElement();   
            console.log('You pressed the "R" key with Shift. Score reset.');
         }
        else if (event.key === 'a'){
            autoplay();
            console.log('You pressed the "a" key. Autoplay toggled.');
        }
      });


      function playGame(playerMove){

        const computerMove = pickComputerMove();

            let result = '';
                if (playerMove === 'scissors'){
                    if (computerMove === 'rock'){
                    result = 'You lose!';
                    } 
                    else if (computerMove === 'paper'){
                    result = 'You win!';
                    } 
                    else if (computerMove === 'scissors'){
                    result = 'You tie!';
                    }
                } 
                else if (playerMove === 'paper'){
                        if (computerMove=== 'rock'){
                        result = 'You win!';
                        } 
                        else if (computerMove === 'paper'){
                        result = 'You tie!';
                        } 
                        else if (computerMove === 'scissors'){
                        result = 'You lose!';
                        }
                    }
                 else if (playerMove === 'rock'){
                        if (computerMove === 'rock'){
                        result = 'You tie!';
                        } 
                        else if (computerMove === 'paper'){
                        result = 'You lose!';
                        } 
                        else if (computerMove === 'scissors'){
                        result = 'You win!';
                        }
                    }

                    if (result === 'You win!'){
                        score.Wins += 1;
                    }
                    else if (result === 'You lose!'){
                        score.Losses += 1;
                    }
                    else if (result === 'You tie!'){
                        score.Ties += 1;
                    }

            localStorage.setItem('score', JSON.stringify(score));

            updateScoreElement();
            document.querySelector('.js-result').innerHTML = result;
            document.querySelector('.js-moves').innerHTML = `you picked ${playerMove} and the computer picked ${computerMove}`
};

    // console.log(`you picked ${playerMove} and the computer picked ${computerMove}. ${result}
    // Wins: ${score.Wins}, Losses: ${score.Losses}, Ties: ${score.Ties}`);
    // }


  function updateScoreElement(){
    document.querySelector('.js-score')
     .innerHTML = `Wins: ${score.Wins} Losses: ${score.Losses} Ties: ${score.Ties}`;
  };
