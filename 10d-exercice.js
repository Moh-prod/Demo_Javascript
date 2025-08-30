 function toggle(selector) {
            const buttonE = document.querySelector(selector)
            if(!buttonE.classList.contains('is-gaming')){
                turnOffButton()
                buttonE.classList.add('is-gaming')
            } else {
                buttonE.classList.remove('is-gaming')
            }
        }
 function turnOffButton() {
    previous = document.querySelector('.is-gaming')
    if (previous) {
        previous.classList.remove('is-gaming')
    }
 }       