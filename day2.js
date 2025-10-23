let firstName = "Ade";
let lastName = "Banke";
console.log("My name is" + " "  + firstName + " " + lastName);
let name = "Adebanke";
let age = 22;
console.log(`My name is ${name} and I am ${age} years old.`);
let course = "JavaScript";
let topic = "Strings";
let sentence = `Today we're learning about ${topic} in ${course}!`;
console.log(sentence);
console.log(`The word '${course}' has ${course.length} letters.`);
console.log(course.toUpperCase());
console.log(course.toLowerCase());
let hobby = "coding";
let intro = `Hi! I'm ${firstName}, and I love ${hobby}.`;
console.log(intro);
console.log(`My name has ${firstName.length} letters.`);
console.log(course.slice(0,4));
console.log(hobby.replace("coding", "designing"));
let message = "JavaScript is fun!";
console.log(message.includes("fun"));
console.log(message.includes("boring"));
console.log(name.length);
let word = "Hello";
console.log(word.charAt(0));
console.log(word.charAt(4));
let fruit = "Pineapple";
console.log(fruit.slice(0, 4));
console.log(fruit.slice(4, 6));
console.log(name.substring(0, 3));
console.log(course.substr(4, 3));
let space = "   hello world    ";
console.log(space.trim());
let text = "I love cats";
console.log(text.replace("cats", "dogs"));
console.log(message.includes("Java"));
console.log(message.includes("Python"));
let items = "apple, banana, orange";
console.log(items.split(","));
let first = "Hello";
let second = "World";
console.log(first.concat(" ", second));
let subject = "banana";
console.log(subject.indexOf("n"));
console.log(subject.lastIndexOf("a"));
let hi = "Hi!";
console.log(hi.repeat(3));
let phrase = "Hello World!";
console.log(phrase.startsWith("Hello"));
console.log(phrase.endsWith("World"));
let fullName = "  adebanke lydia  ";
let cleanName = fullName.trim();
let parts = cleanName.split(" ");
firstName = parts[0];
lastName = parts[1].toUpperCase();
let formatted = firstName.concat(" ", lastName);
let charCount = cleanName.replace(" ", "").length;
console.log(`Original: "${fullName}"`);
console.log(`Trimmed: "${cleanName}"`);
console.log(`Formatted: "${formatted}"`);
console.log(`Character count (no space): ${charCount}`); 
document.getElementById("analyzeBtn").addEventListener("click", function() {
    let sentence = document.getElementById("sentence").value;
    if (sentence.trim() === "") {
        alert("Please enter a sentence first!");
        return;
    }
let clean = sentence.trim();
let formatted = clean.charAt(0).toUpperCase() + clean.slice(1).toLowerCase();
let words = clean.split(" ").filter(word => word !== "").length;
let chars = clean.replace(/\s/g, "").length;
let reversed = clean.split("").reverse().join("");
let loveCheck = clean.toLowerCase().includes("love") ? "❤️ 'Love' found!" : "No 'love' in sentence.";
document.getElementById("formatted").textContent = formatted;
document.getElementById("wordCount").textContent = words;
document.getElementById("charCount").textContent = chars;
document.getElementById("reversed").textContent = reversed;
document.getElementById("loveCheck").textContent = loveCheck;
})
age = 25;
if (age>= 18) {
console.log("You can vote!");
} else {
    console.log("You are too young to vote");
}
let score = 75;
if (score >= 90) {
    console.log("Grade A");
} else if (score>= 70) {
    console.log("Grade B");
} else if (score>= 50) {
    console.log("Grade C");
} else {
    console.log ("Fail");
}
let username = "Adebanke";
let password = "1234";
if (username === "Adebanke") {
    if (password === "1234") {
        console.log("Login successful!");
    } else {
        console.log("Wrong password!");
    }
} else {
    console.log("User not found");
}
let isLoggedIn = true;
let isAdmin = false;
if (isLoggedIn) {
    if (isAdmin) { 
        console.log("Welcome Admin");
    } else {
        console.log("Welcome User");
    }
} else {
    console.log("Please log in first");
}
age= 20;
let hasID = true;
if (age>= 18 && hasID) {
    console.log("You can enter.");
} else {
    console.log("Access Denied.");
}
score = 78;
if (score>=70 && score <= 100) {
    console.log("Grade: A");
} else if (score >= 60) {
    console.log("Grade: B");
} else if (score >= 50) {
    console.log("Grade: C");
} else if (score >= 45) {
    console.log("Grade: D");
} else if (score >= 40) {
    console.log("Grade: E");
} else {
    console.log("Grade: F (Fail)")
}
function checkResult() {
    name = document.getElementById("studentName").value;
    score = Number(document.getElementById("studentScore").value);
    let output = document.getElementById("output");
    let grade, remark, color;
    if (score>= 70 && score <= 100) {
        grade = "A";
        remark = "Excellent";
        color = "green";
    } else if (score >= 60) {
        grade = "B";
        remark = "Very Good";
        color = "limegreen";
    } else if (score >= 50) {
        grade = "C";
        remark = "Good";
        color = "orange";
    } else if (score >= 45) {
        grade = "D";
        remark = "Fair";
        color = "gold";
    } else if (score >= 40) {
        grade = "E";
        remark = "Pass";
        color = "dark orange";
    } else if (score >= 0) {
        grade = "F";
        remark = "Fail";
        color = "red";
    } else {
        output.innerHTML = "Please enter a valid score between 0 and 100";
        output.style.color = "black";
        return;
    }
    output.innerHTML = `${name}, your grade is <b>${grade}</b> (${remark})`;
    output.style.color = color;
}