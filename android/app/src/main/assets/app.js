document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const miniExpr = document.getElementById('miniExpr');
    let currentInput = '0';
    let previousInput = null;
    let operator = null;
    let waitingForSecondOperand = false;

    const updateDisplay = () => {
        display.value = currentInput;
    };

    const handleDigit = (digit) => {
        if (waitingForSecondOperand) {
            currentInput = digit;
            waitingForSecondOperand = false;
        } else {
            currentInput = currentInput === '0' ? digit : currentInput + digit;
        }
        updateDisplay();
    };

    const handleDecimal = () => {
        if (waitingForSecondOperand) {
            currentInput = '0.';
            waitingForSecondOperand = false;
            updateDisplay();
            return;
        }
        if (!currentInput.includes('.')) {
            currentInput += '.';
            updateDisplay();
        }
    };

    const handleOperator = (nextOperator) => {
        const inputValue = parseFloat(currentInput);

        if (operator && waitingForSecondOperand) {
            operator = nextOperator;
            return;
        }

        if (previousInput === null) {
            previousInput = inputValue;
        } else if (operator) {
            const result = calculate(previousInput, inputValue, operator);
            currentInput = String(result);
            previousInput = result;
            updateDisplay();
        }

        waitingForSecondOperand = true;
        operator = nextOperator;
        miniExpr.textContent = `${previousInput} ${getOperatorSymbol(operator)}`;
    };

    const calculate = (first, second, op) => {
        switch (op) {
            case 'add': return first + second;
            case 'subtract': return first - second;
            case 'multiply': return first * second;
            case 'divide': return first / second;
            default: return second;
        }
    };

    const getOperatorSymbol = (op) => {
        switch (op) {
            case 'add': return '+';
            case 'subtract': return '-';
            case 'multiply': return '×';
            case 'divide': return '÷';
            default: return '';
        }
    };

    const handleClear = () => {
        currentInput = '0';
        previousInput = null;
        operator = null;
        waitingForSecondOperand = false;
        miniExpr.textContent = '';
        updateDisplay();
    };

    const handleEquals = () => {
        if (!operator || previousInput === null) return;

        const inputValue = parseFloat(currentInput);
        const result = calculate(previousInput, inputValue, operator);

        const expression = `${previousInput} ${getOperatorSymbol(operator)} ${inputValue} =`;
        miniExpr.textContent = expression;

        // Add to history
        addToHistory(expression, result);

        currentInput = String(result);
        previousInput = null;
        operator = null;
        waitingForSecondOperand = true;
        updateDisplay();
    };

    const handleSign = () => {
        currentInput = String(parseFloat(currentInput) * -1);
        updateDisplay();
    };

    const handlePercent = () => {
        currentInput = String(parseFloat(currentInput) / 100);
        updateDisplay();
    };

    const handleMyR = () => {
        const rollNumber = currentInput;
        // Remove any non-digit characters (like decimals or negative signs if present, though roll numbers are usually positive integers)
        const cleanNumber = rollNumber.replace(/\D/g, '');

        if (cleanNumber.length === 0) {
            return;
        }

        let sum = 0;
        for (let i = 0; i < cleanNumber.length; i++) {
            sum += parseInt(cleanNumber[i], 10);
        }

        currentInput = String(sum);
        miniExpr.textContent = `Sum(${rollNumber}) =`;

        // Add to history
        addToHistory(`Sum(${rollNumber})`, sum);

        updateDisplay();
        // Reset state for new calculation
        previousInput = null;
        operator = null;
        waitingForSecondOperand = true; // Treat as a result
    };

    // Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        themeToggle.textContent = isDark ? 'Dark' : 'Light';
    });

    // Accent Toggle
    const accentBtn = document.getElementById('accentBtn');
    const accents = [
        { name: 'Blue', color: '#4285f4' },
        { name: 'Purple', color: '#9c27b0' },
        { name: 'Orange', color: '#ff9800' },
        { name: 'Green', color: '#4caf50' }
    ];
    let currentAccentIndex = 0;

    accentBtn.addEventListener('click', () => {
        currentAccentIndex = (currentAccentIndex + 1) % accents.length;
        const newAccent = accents[currentAccentIndex];
        document.documentElement.style.setProperty('--accent-color', newAccent.color);
        document.documentElement.style.setProperty('--equals-bg', newAccent.color);
    });

    // History Feature
    const history = [];
    const historyBtn = document.getElementById('historyBtn');
    const historyModal = document.getElementById('historyModal');
    const closeHistory = document.getElementById('closeHistory');
    const historyList = document.getElementById('historyList');
    const exportCsv = document.getElementById('exportCsv');
    const clearHistory = document.getElementById('clearHistory');

    const addToHistory = (expression, result) => {
        history.push({ expression, result, timestamp: new Date().toLocaleString() });
    };

    const renderHistory = () => {
        historyList.innerHTML = '';
        history.slice().reverse().forEach(item => {
            const li = document.createElement('li');
            li.textContent = `${item.expression} ${item.result}`;
            li.style.padding = '5px 0';
            li.style.borderBottom = '1px solid var(--operator-color)';
            historyList.appendChild(li);
        });
    };

    historyBtn.addEventListener('click', () => {
        renderHistory();
        historyModal.style.display = 'flex';
        historyModal.setAttribute('aria-hidden', 'false');
    });

    closeHistory.addEventListener('click', () => {
        historyModal.style.display = 'none';
        historyModal.setAttribute('aria-hidden', 'true');
    });

    // Close modal on outside click
    window.addEventListener('click', (event) => {
        if (event.target === historyModal) {
            historyModal.style.display = 'none';
            historyModal.setAttribute('aria-hidden', 'true');
        }
    });

    exportCsv.addEventListener('click', () => {
        if (history.length === 0) {
            alert('No history to export');
            return;
        }
        const csvContent = "data:text/csv;charset=utf-8,"
            + "Expression,Result,Timestamp\n"
            + history.map(e => `"${e.expression}","${e.result}","${e.timestamp}"`).join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "calculator_history.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });

    clearHistory.addEventListener('click', () => {
        history.length = 0;
        renderHistory();
    });

    document.querySelector('.keys').addEventListener('click', (event) => {
        const target = event.target;
        if (!target.matches('button')) return;

        if (target.dataset.digit) {
            if (target.dataset.digit === '.') {
                handleDecimal();
            } else {
                handleDigit(target.dataset.digit);
            }
        } else if (target.dataset.action) {
            const action = target.dataset.action;
            switch (action) {
                case 'add':
                case 'subtract':
                case 'multiply':
                case 'divide':
                    handleOperator(action);
                    break;
                case 'equals':
                    handleEquals();
                    break;
                case 'clear':
                    handleClear();
                    break;
                case 'sign':
                    handleSign();
                    break;
                case 'percent':
                    handlePercent();
                    break;
                case 'myr':
                    handleMyR();
                    break;
            }
        }
    });
});
