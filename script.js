const currentDisplay = document.getElementById("currentDisplay");
const previousDisplay = document.getElementById("previousDisplay");

let currentValue = "";
let previousValue = "";
let operator = null;
let resetScreen = false;

function updateDisplay() {
    currentDisplay.textContent = currentValue || "0";
    previousDisplay.textContent =
        previousValue && operator
            ? `${previousValue} ${getOperatorSymbol(operator)}`
            : "";
}

function getOperatorSymbol(operator) {
    const symbols = {
        "+": "+",
        "-": "−",
        "*": "×",
        "/": "÷",
        "%": "%"
    };

    return symbols[operator] || operator;
}

function appendNumber(number) {
    if (resetScreen) {
        currentValue = "";
        resetScreen = false;
    }

    if (number === "." && currentValue.includes(".")) {
        return;
    }

    if (number === "." && currentValue === "") {
        currentValue = "0";
    }

    currentValue += number;
    updateDisplay();
}

function chooseOperator(selectedOperator) {
    if (currentValue === "" && previousValue === "") {
        return;
    }

    if (currentValue === "" && previousValue !== "") {
        operator = selectedOperator;
        updateDisplay();
        return;
    }

    if (previousValue !== "" && operator) {
        calculate();
    }

    previousValue = currentValue;
    currentValue = "";
    operator = selectedOperator;

    updateDisplay();
}

function calculate() {
    if (previousValue === "" || currentValue === "" || !operator) {
        return;
    }

    const firstNumber = parseFloat(previousValue);
    const secondNumber = parseFloat(currentValue);

    let result;

    switch (operator) {
        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            if (secondNumber === 0) {
                currentValue = "Error";
                previousValue = "";
                operator = null;
                updateDisplay();
                return;
            }

            result = firstNumber / secondNumber;
            break;

        case "%":
            result = firstNumber % secondNumber;
            break;

        default:
            return;
    }

    currentValue = String(
        Number.isInteger(result)
            ? result
            : parseFloat(result.toFixed(10))
    );

    previousValue = "";
    operator = null;
    resetScreen = true;

    updateDisplay();
}

function clearCalculator() {
    currentValue = "";
    previousValue = "";
    operator = null;
    resetScreen = false;

    updateDisplay();
}

function deleteNumber() {
    if (resetScreen) {
        return;
    }

    currentValue = currentValue.slice(0, -1);
    updateDisplay();
}

document.querySelectorAll("[data-number]").forEach(button => {
    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });
});

document.querySelectorAll("[data-operator]").forEach(button => {
    button.addEventListener("click", () => {
        chooseOperator(button.dataset.operator);
    });
});

document.querySelector("[data-action='calculate']")
    .addEventListener("click", calculate);

document.querySelector("[data-action='clear']")
    .addEventListener("click", clearCalculator);

document.querySelector("[data-action='delete']")
    .addEventListener("click", deleteNumber);

document.addEventListener("keydown", event => {

    if (
        (event.key >= "0" && event.key <= "9") ||
        event.key === "."
    ) {
        appendNumber(event.key);
    }

    if (["+", "-", "*", "/", "%"].includes(event.key)) {
        chooseOperator(event.key);
    }

    if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
    }

    if (event.key === "Backspace") {
        deleteNumber();
    }

    if (event.key === "Escape") {
        clearCalculator();
    }
});