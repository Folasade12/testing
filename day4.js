let fruits = ["apple", "banana", "cherry"];
let scores = [10, 20, 30, 40, 50];
let mixedArray = ["John", 25, true];
let matrix = [
    [1, 2],
    [3, 4],
    [5, 6]
];
console.log(fruits);
console.log(scores);
console.log(mixedArray);
console.log(matrix);
console.log(fruits [2]);
console.log(mixedArray [1]);
console.log(matrix [0]);
fruits[1] = "blueberry";
console.log(fruits);
console.log(fruits.length);
fruits[fruits.length] = "orange";
console.log(fruits);
for (let i =0; i < fruits.length; i++) {
    console.log("I like " + fruits[i]);
}
fruits.push("kiwi");
console.log(fruits);
fruits.unshift("mango");
console.log(fruits);
let friends = ["Tom", "Bernard", "David", "Amy", "Adebanke"];
console.log("My friends are: " + friends.join(", "));
let shoppingList = ["Milk", "Egg", "Bread"];
shoppingList.push("Butter");
console.log("shoppingList: " + shoppingList.join(", "));
let grid = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
];
console.log("Middle element:", grid[2][1]);
let students = ["Tee", "Adebanke", "Lenny", "Precious"];
const showBtn = document.getElementById("showBtn");
const addBtn = document.getElementById("addBtn");
const removeLastBtn = document.getElementById("removeLastBtn");
const addFirstBtn = document.getElementById("addFirstBtn");
const removeFirstBtn = document.getElementById("removeFirstBtn");
const insertBtn = document.getElementById("insertBtn");
const copyBtn = document.getElementById("copyBtn");
const studentList = document.getElementById("studentList");
function displayStudents() {
    studentList.innerHTML = "";
    for (let i = 0; i < students.length; i++) {
        let li = document.createElement("li");
        li.textContent = students[i];
        studentList.appendChild(li);
    }
};
showBtn.addEventListener("click", displayStudents);
addBtn.addEventListener("click", function() {
    let newStudent = prompt("Enter new student name:");
    if (newStudent) {
        students.push(newStudent);
        alert(`${newStudent} added successfully!`);
        displayStudents();
    } else {
        alert("Invalid name. Try again.")
    }
})
removeLastBtn.addEventListener("click", function() {
    if (students.length > 0) {
        const removed = students.pop();
        alert(`${removed} removed successfully!`);
        displayStudents();
    } else {
        alert("No students left to remove!");
    }
});
addFirstBtn.addEventListener("click", function() {
    const newStudent = prompt("Enter a new student to add first:");
    if (newStudent && newStudent.trim() !== "") {
        students.unshift(newStudent.trim());
        displayStudents();
    }
});
removeFirstBtn.addEventListener("click", function() {
    if (students.length > 0) {
        const removed = students.shift();
        alert(`${removed} removed from the beginning!`);
        displayStudents();
    }
});
insertBtn.addEventListener("click", function(){
    const index = Number(prompt("Enter the position (1-based index):"));
    const name = prompt("Enter the student name to insert:");
    if (index && name && index > 0 && index <= students.length + 1) {
        students.splice(index - 1, 0, name.trim());
        displayStudents();
    }
});
copyBtn.addEventListener("click", function(){
    if (students.length === 0) {
        alert("No students to copy!");
        return;
    }
    const start = Number(prompt("Enter start index (-1 based index):"));
    const end = Number(prompt("Enter end index (-1 based index, optional):"));
    const copy = students.slice(start -1, end || students.length);
    alert(`Copied students: ${copy.join(", ")}`);
});