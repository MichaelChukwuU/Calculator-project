'use strict';
const numbers = document.querySelectorAll('.num');
const display = document.querySelector('.display');
const operators = document.querySelectorAll('.operator');
const delBtn = document.querySelector('.del-btn');
const clearBtn = document.querySelector('.clear-btn');
const equalsBtn = document.querySelector('.equals-btn');

//Global variables
let currentInput = '';
let previousInput = '';
let currentOperator = '';

let justCalculated = false;

// Function to update the display
function updateDisplay(value) {
    display.textContent = value || '0';
}

// Numbers
numbers.forEach((number) => {
    if (justCalculated) {
        currentInput = '';
        justCalculated = false;
    }

    number.addEventListener('click', () => {
        currentInput += number.textContent;
        updateDisplay(currentInput);
    });
});

// Operators
operators.forEach((operator) => {
    operator.addEventListener('click', () => {
        if (currentInput === '' && previousInput !== '') {
            currentOperator = operator.textContent; // Change operator if no current input
            return;
        }
        if (currentInput !== '') {
            if (previousInput !== '') {
                calculate(); //chain calculations
            } else {
                previousInput = currentInput; // Set previous input if it's empty
            }
            currentInput = '';
        }
        currentOperator = operator.textContent;
        // updateDisplay(previousInput + ' ' + currentOperator);
    })
});

// Equals
equalsBtn.addEventListener('click', () => {
    if (currentInput !== '' && previousInput !== '') {
        calculate();
    }
    justCalculated = true;
});

//delete
delBtn.addEventListener('click', () => {
    if (currentInput === '' && previousInput !== '') {
        previousInput = previousInput.slice(0, -1)
        updateDisplay(previousInput)
    } else if (currentInput !== '') {
        currentInput = currentInput.slice(0, -1);
        updateDisplay(currentInput)
    } else {
        updateDisplay('0');
    }
});

// Clear
clearBtn.addEventListener('click', () => {
    currentInput = '';
    previousInput = '';
    currentOperator = '';
    updateDisplay();
});

// Calculate function
function calculate() {
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(current)) return;

    switch (currentOperator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                updateDisplay('Error');
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }

    result = Number(result.toFixed(2)); // Limit to 2 decimal places
    updateDisplay(result);
    previousInput = result.toString();
    currentInput = '';
}






