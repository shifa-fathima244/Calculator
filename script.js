const expressionInput = document.getElementById('expression');
const resultInput = document.getElementById('result');
let expression = '';

function appendToExpression(value) {
    expression += value;
    expressionInput.value = expression;
}

function clearDisplay() {
    expression = '';
    expressionInput.value = '';
    resultInput.value = '';
}

function deleteLast() {
    expression = expression.slice(0, -1);
    expressionInput.value = expression;
}

function calculate() {
    try {
        const result = eval(expression);
        resultInput.value = result;
    } catch (error) {
        resultInput.value = 'Error';
    }
}
