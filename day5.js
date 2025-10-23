console.log("JS loaded and running!");
function greet () {
    console.log("Hello Adebanke!");
}
greet();
function greetUser(name) {
    console.log(`Hello, ${name}! Welcome back.`);
}
greetUser("Adebanke");
greetUser("Tee");
function add(a, b) {
    return a + b;
}
function subtract(a,b) {
    return a - b;
}
function multiply(a, b) {
    return a * b;
}
function divide(a,b) {
    return b === 0 ? "Cannot be divided by zero" : a / b;
}
console.log("Addition:", add(4, 2));
console.log("Subtraction", subtract(4,2));
console.log("Multiplication:", multiply(4, 2));
console.log("Division:", divide(4, 2));
let sum = add(5, 7);
console.log(sum);
function add(c, d) {
    return c + d;
}
function subtract(c, d) {
    return c - d;
}
function multiply(c, d) {
    return c * d;
}
function divide(c, d) {
    return d === 0 ? "Cannot be divided by zero" : c / d;
}
function modulus(c, d) {
    return c % d;
}
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultDisplay = document.getElementById("result");
document.getElementById("addBtn").addEventListener("click", function(){
    const result = add(Number(num1Input.value), Number(num2Input.value));
    resultDisplay.textContent = `Result: ${result}`;
});
document.getElementById("subtractBtn").addEventListener("click", function(){
    const result = subtract(Number(num1Input.value), Number(num2Input.value));
    resultDisplay.textContent = `Result: ${result}`;
});
document.getElementById("multiplyBtn").addEventListener("click", function(){
    const result = multiply(Number(num1Input.value), Number(num2Input.value));
    resultDisplay.textContent = `Result: ${result}`;
});
document.getElementById("divideBtn").addEventListener("click", function(){
    const result = divide(Number(num1Input.value), Number(num2Input.value));
    resultDisplay.textContent = `Result: ${result}`;
});
document.getElementById("modBtn").addEventListener("click", function(){
    const result = modulus(Number(num1Input.value), Number(num2Input.value));
    resultDisplay.textContent = `Result: ${result}`;
});
const calc = (e, f, operation) => {
    if (operation === "add") return e + f;
    if (operation === "subtract") return e - f;
    if (operation === "multiply") return e * f;
    if (operation === "divide") return f !== 0 ? e / f : "Cannot divide by zero";
    return "Invalid operation";    
}
console.log(calc(10, 5, "add"));
console.log(calc(10, 5, "multiply"));
const calculate = (g, h, operation) => {
    if (operation === "add") return g + h;
    if (operation === "subtract") return g - h;
    if (operation === "multiply") return g * h;
    if (operation === "divide") return h !== 0 ? g / h : "Cannot divide by zero";
    return "Invalid operation";    
};
document.getElementById("calculateBtn").addEventListener("click", function() {
    const num3 = Number(document.getElementById("num3").value);
    const num4 = Number(document.getElementById("num4").value);
    const operation = document.getElementById("operation").value;
    const resultBox = document.getElementById("result1");
    const result1 = calculate(num3, num4, operation);
    resultBox.textContent = `Result: ${result1}`;
});
let name = "Adebanke";
function introduce() {
    let hobby = "coding";
    if (true) {
        let mood = "happy";
        console.log(`${name} is ${mood} while ${hobby}`);
    }
    console.log(mood);
}
introduce();
document.addEventListener("DOMContentLoaded", function(){
let totalBalance= 0;
function calculateBalance() {
    let income = Number(document.getElementById("income").value);
    let expense = Number(document.getElementById("expense").value);
    if (!isNaN(income) && !isNaN(expense)) {
        totalBalance = income - expense;
        const message = getMessage(income, expense);
        document.getElementById("result2").innerHTML = `
        ${message}<br>
        Your balance is <strong>#${totalBalance}</strong>
            `;
    } else {
        document.getElementById("result2").textContent = "Please enter valid numbers";
    }
}
function getMessage(income, expense) {
    return income > expense
    ? "You're saving money!"
    : income < expense
    ? "You're overspending!"
    : "You're breaking even!";
}
document.getElementById("calculateBlc").addEventListener("click", calculateBalance);
});