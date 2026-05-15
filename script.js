//TASK 1: Sum of two numbers
function calculateSum() {
    // Getting values from input fields
    let num1 = parseFloat(document.getElementById('num1').value);
    let num2 = parseFloat(document.getElementById('num2').value);

    // Checking if inputs are valid numbers
    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById('sumResult').innerHTML = "Please enter valid numbers.";
        return;
    }

    // Calculate sum
    let sum = num1 + num2;

    // Display result
    document.getElementById('sumResult').innerHTML = `The sum of ${num1} and ${num2} is <strong>${sum}</strong>.`;
}

//TASK 2: Square numbers from 1 to 10
// Function to square a single number
function square(num) {
    return num * num;
}

// Function to display squares from 1 to 10
function showSquares() {
    let resultText = "";
    for (let i = 1; i <= 10; i++) {
        let squared = square(i);
        resultText += `The square of ${i} is ${squared}\n`;
    }
    document.getElementById('squaresResult').innerText = resultText;
}

//TASK 3: Maximum of three numbers using prompts
function findMax() {
    // Prompt for three numbers
    let input1 = prompt("Enter first number:");
    let input2 = prompt("Enter second number:");
    let input3 = prompt("Enter third number:");

    // Convert to numbers
    let num1 = parseFloat(input1);
    let num2 = parseFloat(input2);
    let num3 = parseFloat(input3);

    // Checking for invalid inputs
    if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
        document.getElementById('maxResult').innerText = "Invalid input. Please enter numbers only.";
        return;
    }

    // Use Math.max to get maximum
    let maxValue = Math.max(num1, num2, num3);

    // Display nicely
    let output = `First number: ${num1}\nSecond number: ${num2}\nThird number: ${num3}\n\nThe maximum value is: <strong>${maxValue}</strong>`;
    document.getElementById('maxResult').innerHTML = output;
}