  function appendToDisplay(value) {
            document.getElementById('display').value += value;
        }

        function clearDisplay() {
            document.getElementById('display').value = '';
        }

        function calculateResult() {
            const display = document.getElementById('display');
            try {
                display.value = eval(display.value); 
            } catch (e) {
                display.value = 'Erro';
            }
        }

        function calculateSqrt() {
            const display = document.getElementById('display');
            try {
                const value = parseFloat(display.value);
                if (isNaN(value)) {
                    display.value = 'Erro';
                } else {
                    display.value = Math.sqrt(value);
                }
            } catch (e) {
                display.value = 'Erro';
            }
        }