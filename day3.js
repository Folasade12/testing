let day = 4;
let dayName;
switch (day) {
    case 1:
        dayName = "Monday";
        break;
    case 2:
        dayName = "Tuesday";
        break;
    case 3:
        dayName = "Wednesday";
        break;
    case 4:
        dayName = "Thursday";
        break;
    case 5:
        dayName = "Friday";
        break;
    case 6:
        dayName = "Saturday";
        break;
    case 7:
        dayName = "Sunday";
        break;
    default:
        dayName= "Invalid";                            
}
console.log(`Today is ${dayName}`);
let grade = "B";
switch (grade) {
    case "A":
        console.log("Excellent");
        break;
    case "B":
        console.log("Very Good");
        break;
    case "C":
        console.log("Good");
        break;
    case "D":
        console.log("Fair");
        break;
    default:
        console.log("Fail");
}
let score = 45;
let result = score >= 50 ? "Pass" : "Fail";
console.log(result);
let time = 20;
let greeting = time < 12 ? "Good morning" : "Good evening";
console.log(greeting);
let light = "blue";
let speed = 70;
switch (light) {
    case "red":
        console.log("STOP🚦");
        break;
    case "yellow":
        console.log("GET READY🚸");
        break;  
    case "green":
        console.log("GO✅");
        break;
    default:
        console.log("Invalid light color")        
}
let message = speed > 60 ? "You're speeding!" : "Safe driving!";
console.log(message);
day = 12;
if (day === 1) {
    console.log("Monday");
} else if (day === 2) {
    console.log("Tuesday");
} else if (day === 3) {
    console.log("Wednesday");
} else if (day === 4) {
    console.log("Thursday");
} else if (day === 5) {
    console.log("Friday");
} else if (day === 6) {
    console.log("Saturday");
} else if (day === 7) {
    console.log("Sunday");
} else {
    console.log("Invalid day")
}
day = 7;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;   
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
    default:
        console.log("Invalid day")  
}
day = 6;
let type = (day === 6 || day === 7) ? "Weekend" : "Weekday";
console.log(type);
light = "green";
switch (light) {
    case "red":
        console.log("STOP - the light is RED!");
        break;
    case "yellow":
        console.log("GET READY - the light is YELLOW!");
        break;
    case "green":
        console.log("GO - the light is GREEN!");
        break;
    default:
        console.log("Invalid light color!");
}
speed = 50;
message = speed > 60 ? "You are speeding" : "Safe speed";
console.log(message);
document.getElementById("checkGrade").addEventListener("click", function() {
    const name = document.getElementById("studentName").value;
    const score = Number(document.getElementById("score").value);
    const result = document.getElementById("result");
    let grade;
     message = "";
    if (score >= 70) grade = "A";
    else if (score >= 60) grade = "B";
    else if (score >= 50) grade = "C";
    else if (score >= 40) grade = "D";
    else grade = "F"; 
    message = `Using if-else: Hi ${name || "Student"}, your grade is ${grade}`;
    console.log(message);
    switch (true) {
        case score >= 70:
            grade = "A";
            break;
        case score >= 60:
            grade = "B";
            break;
        case score >= 50:
            grade = "C";
            break;
        case score >= 40:
            grade = "D";
            break;
        default:
            grade = "F"
    }
    message = `Using switch: Hi ${name || "Student"}, your grade is ${grade}`;
    console.log(message);
    grade =
      score >= 70 ? "A" :
      score >= 60 ? "B" :
      score >= 50 ? "C" :
      score >= 40 ? "D" :
      score >= 0 ? "F" : "Invalid";
    message = `Using Ternary: Hi ${name || "Student"}, your grade is ${grade}`;
    console.log(message);
    result.className = "";
    if (grade === "A") result.classList.add("grade-A");
    else if (grade === "B") result.classList.add("grade-B");
    else if (grade === "C") result.classList.add("grade-C");
    else if (grade === "D") result.classList.add("grade-D");
    else if (grade === "F") result.classList.add("grade-F");
    result.classList.remove("fade-in");
    void result.offsetWidth;
    result.classList.add("fade-in");
    result.innerText = message;
    result.style.opacity = 1;
});
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
let i = 1;
while (i <= 5) {
    console.log("Count:", i);
    i++;
}
let j = 6;
do {
    console.log("Count:", i);
    i++;
} while (i <= 5);
for (let i = 1; i <= 5; i++) {
    if (i === 3) continue;
    if (i === 5) break;
    console.log(i);
}
for (let i = 2; i <= 20; i+=2) {
    console.log(i);
}
console.log("=== Multiplication Table of 5 (for loop) ===");
for (let i = 1; i <= 10; i++) {
    console.log(`5 x ${i} = ${5 * i}`);
}
console.log("=== Multiplication Table of 5 (while loop) === ");
i = 1;
while (i <= 10) {
    console.log(`5 x ${i} = ${5 * i}`);
    i++;
}
console.log("=== Multiplication Table of 5 (do..while loop) === ");
let m = 1;
do {
    console.log(`5 x ${m} = ${5 * m}`);
    m++;
} while (m <= 10);
const button = document.getElementById("generateBtn");
const output = document.getElementById("output");
button.addEventListener("click", function () {
    const input = document.getElementById("numberInput");
    const num = Number(input.value);
    output.innerHTML = "";
    if (isNaN(num) || input.value === "") {
        output.innerHTML = "<p>Please enter a valid number!</p>";
        return;
    }
    let result = `<h3>Multiplication Table of ${num}</h3>`;
    result += "<ul>";
    for (let i = 1; i <= 12; i++) {
        const answer = num * i;
        result += `<li>${num} x ${i} = ${answer}</li>`;
    }
    result += "</ul>";
    output.innerHTML = result;
});