// transform JSON in object using parse, and call the score by getItem
    let score = JSON.parse(localStorage.getItem('score')) || {
        wins: 0,
        losses: 0,
        ties: 0
      }

     updateScore();
     
     let isAutoPlay = false
     let intervalId

      function autoPlay() {
        playing = document.querySelector('.js-autoplay')
        if (playing.innerHTML === 'Auto play') {
            playing.innerHTML = 'Stop playing';
        } else {
            playing.innerHTML = 'Auto play'
        }

        if(!isAutoPlay) {
            intervalId = setInterval(() => {
            const playerMove = pickComputer()
            playGame(playerMove)
        }, 1000)
        isAutoPlay = true
        } else {
            clearInterval(intervalId)
            isAutoPlay = false
        }
        
      }
     
      document.querySelector('.js-rock-button').addEventListener('click', () => {
        playGame('rock')
      })
      document.querySelector('.js-paper-button').addEventListener('click', () => {
        playGame('paper')
      })
      document.querySelector('.js-scissors-button').addEventListener('click', () => {
        playGame('scissors')
      })

      document.querySelector('.js-reset').addEventListener('click', () => {
        score.losses = 0
        score.wins = 0
        score.ties = 0
        localStorage.removeItem('score')
        updateScore();
    })


      document.querySelector('.js-autoplay').addEventListener('click', () => {
        autoPlay();
      })



      document.body.addEventListener('keydown', (event) => {
        if (event.key === 'r'){
          playGame('rock')
        } else if(event.key === 'p'){
          playGame('paper')
        } else if (event.key === 's'){
          playGame('scissors')
        } else if (event.key === 'a') {
            autoPlay();
        } else if (event.key === ' ') {
            let back = document.querySelector('.reset-button')
            back.innerHTML = `Are you sure you want to reset the score?<br>
            <button class="yes-button">Yes</button>
            <button class="no-button">No</button>`;
            // Ajout des listeners pour les boutons Yes et No
            document.querySelector('.yes-button').onclick = function() {
                score.losses = 0;
                score.wins = 0;
                score.ties = 0;
                localStorage.removeItem('score');
                updateScore();
                back.innerHTML = '';
            };
            document.querySelector('.no-button').onclick = function() {
                back.innerHTML = '';
            };
        }
      })

     
    function playGame(playerMove) {
      const computerMove = pickComputer();

      let result = '';

      if (playerMove === 'Scissors') {
        if (computerMove === 'Rock') {
          result = 'You lose'
        } else if (computerMove === 'Paper') {
          result = 'You win'
        } else if (computerMove === 'Scissors') {
          result = 'Tie'
        }

      } else if (playerMove === 'Paper') {
        if (computerMove === 'Rock') {
          result = 'You win'
        } else if (computerMove === 'Paper') {
          result = 'Tie'
        } else if (computerMove === 'Scissors') {
          result = 'You lose'
        }

      } else if (playerMove === 'Rock') {
        if (computerMove === 'Rock') {
          result = 'Tie'
        } else if (computerMove === 'Paper') {
          result = 'You lose'
        } else if (computerMove === 'Scissors') {
          result = 'You win'
        }
      }

      if(result == 'You win'){
        score.wins += 1
      } else if(result == 'You lose'){
        score.losses += 1
      } else if(result == 'Tie'){
        score.ties += 1
      }
      // setItem allow to save permanantly in localStorage
      localStorage.setItem('score', JSON.stringify(score)); // transform score(object) in JSON(string)

      updateScore();
    
        document.querySelector('.js-moves')
        .innerHTML = (`You
      <img src="Paper-emoli_files/${playerMove}-emoji.png" 
      class="move-icon">
      <img src="Paper-emoli_files/${computerMove}-emoji.png" 
      class="move-icon">
      Computer`)
    
        document.querySelector('.js-result')
        .innerHTML = (result);
    }

    function updateScore() {
        document.querySelector('.js-score')
      .innerHTML =  (`Wins: ${score.wins}, Losses: ${score.losses},
       Tie: ${score.ties} `)
    }

    
    
    

    let computerMove = ''
    function pickComputer() {
      const randomNumber = Math.random()

      if (randomNumber >= 0 && randomNumber < 1 / 3) {
        computerMove = 'Rock'
      } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
        computerMove = 'Paper'
      } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
        computerMove = 'Scissors'
      }
      return computerMove
    }