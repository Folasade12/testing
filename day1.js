function changeText() {
    let text = document.getElementById("text");
    text.innerHTML = "You just changed me using Javascript!";
    text.style.color = "blue";
}
function changeMessage() {
    const message = document.getElementById("greeting");
    message.innerHTML = "You just used Javascript successfully";
    message.style.color = "pink";
    console.log("The text has been changed!")
}
// This is a single line comment
console.log("Welcome to my day 1 of Javascript!");
alert("Hello, Adebanke! You just triggered a JS alert box");
let name = "Adebanke";
const course = "Frontend Development";
let age = 22;
let isStudent = true;
let skills = ["HTML", "CSS", "JavaScript"];
let info = {city: "Ile-Ife", school: "OAU", country: "Nigeria"};
let hobbies = ["Coding", "Reading", "Music"];
console.log("==== PERSONAL CARD INFO ====");
console.log(`Hi, I'm ${name}, a ${age}-year-old learning ${course}.`);
console.log(`Name: ${name}`);
console.log(`Age: ${age}`);
console.log(`Skills: ${skills}`);
console.log(`Hobbies: ${hobbies}`);
console.log("Student:", isStudent);
console.log("Skills:", skills);
console.log("Details:", info);
console.log("=== DATA TYPES ===");
console.log(typeof name, typeof age,typeof isStudent, typeof skills, typeof hobbies, typeof info);
let a = 10;
let b = 3;
console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
console.log(a ** b);
let x = 10;
x += 5;
x *= 2;
x -= 10;
console.log(x);
console.log(age > 16);
console.log(age < 16);
console.log(age == '22');
console.log(age === '22');
age = 20; 
isStudent = false;
age = 19;
let country = "Nigeria";
console.log(age > 18 && isStudent);
console.log(age > 18 || isStudent);
console.log(!isStudent);
if (age >= 18 && country === "Nigeria") {
    console.log("You are eligible");
    alert("You are eligible");
} else {
    console.log("Sorry, not eligible");
    alert("Sorry, not eligible");
}
age = 20;
let hasID = false;
let hasSchoolID = true;
if (age >= 18 && hasID || hasSchoolID) {
    console.log("You are eligible");
    alert("You are eligible")
} else {
    console.log("Sorry, you're not eligible!");
    alert("Sorry, you're not eligible");
}