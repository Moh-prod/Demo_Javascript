 let calculation = localStorage.getItem('calculation') || '';

    // display the calculation on first load
        displayCalculation();

        function updateCalculation(value) {
            calculation += value
            displayCalculation();
            localStorage.setItem('calculation', calculation)
        }
        function displayCalculation() {
            document.querySelector('.calculator-result').innerHTML = calculation
        }