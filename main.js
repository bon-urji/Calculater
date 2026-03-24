let display = document.getElementById('display');
    let current = '0';
    let previous = '';
    let operator = null;

    function updateDisplay() {
        display.textContent = current;
    }

    function appendNum(num) {
        if (current === '0' && num !== '.') current = num;
        else current += num;
        updateDisplay();
    }

    function appendOp(op) {
        previous = current;
        operator = op;
        current = '0';
    }

    function calculate() {
        if (!operator) return;
        let result;
        const a = parseFloat(previous);
        const b = parseFloat(current);

        switch(operator) {
            case '+': result = a + b; break;
            case '-': result = a - b; break;
            case '*': result = a * b; break;
            case '/': result = (b !== 0) ? a / b : 'Error'; break;
        }
        current = result.toString();
        operator = null;
        updateDisplay();
    }

    function clearAll() {
        current = '0';
        previous = '';
        operator = null;
        updateDisplay();
    }

    function toggleSign() {
        current = (parseFloat(current) * -1).toString();
        updateDisplay();
    }

    function percent() {
        current = (parseFloat(current) / 100).toString();
        updateDisplay();
    }

    updateDisplay();