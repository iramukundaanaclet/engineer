function calculate(num1, num2, operator) {
    let a = parseFloat(num1);
    let b = parseFloat(num2);

    if (isNaN(a) || isNaN(b)) {
        return "Invalid number input";
    }

    switch (operator) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "*":
            return a * b;
        case "/":
            if (b === 0) {
                return "Division by zero error";
            }
            return a / b;
        default:
            return "Invalid operator";
    }
}

// Example usage
console.log(calculate("5", "3", "+")); // 8
console.log(calculate("10", "0", "/")); // Division by zero error
console.log(calculate("7", "2", "*")); // 14
console.log(calculate("9", "4", "-")); // 5
console.log(calculate("5", "3", "%")); // Invalid operator
