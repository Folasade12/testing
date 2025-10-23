let students = [ ];
function getGrade(score) {
    if (score >= 70) return "A";
    if (score >= 60) return "B";
    if (score >= 50) return "C";
    if (score >= 40) return "D";
    if (score >= 0) return "F";
    return "Invalid"
}
function displayStudents() {
    const list = document.getElementById("studentList");
    list.innerHTML = "";
    if (students.length === 0) {
        list.innerHTML = "<li>No students added yet</li>";
        return;
    }
    students.forEach((student, index) => {
        const li = document.createElement("li");
        li.textContent = `${index + 1}. ${student.name}- ${student.score} (${student.grade})`;
        list.appendChild(li);
    });
}
const name = document.getElementById("addBtn").addEventListener("click", () => {
    const name = document.getElementById("name").value.trim();
    const score = Number(document.getElementById("score").value);
    if (!name || isNaN(score)) {
        alert("Please enter valid name and score!");
        return;
    }
    const grade = getGrade(score);
    students.push({name, score, grade});
    displayStudents();
    document.getElementById("name").value = "";
    document.getElementById("score").value = "";
});
document.getElementById("clearBtn").addEventListener("click", () => {
    students = [];
    displayStudents();
});
displayStudents();
const moodInput = document.getElementById("moodInput");
const checkBtn = document.getElementById("checkBtn");
const response = document.getElementById("response");
const body = document.body;
checkBtn.addEventListener("click", function(){
    const mood = moodInput.value.toLowerCase();
    let message = "";
    body.className = "";
    if (mood === "happy") {
        message = "Yay! Keep smiling, sunshine!";
        body.classList.add("happy");
    } else if (mood === "sad") {
        message = "Sending hugs, Everything will be fine";
        body.classList.add("sad");
    } else if (mood === "angry") {
        message = "Take a deep breath, Calm down";
        body.classList.add("angry");
    } else if (mood === "tired") {
        message = "You deserve some rest";
        body.classList.add("tired");
    } else if (mood === "") {
        message = "Please type your mood first";
    } else {
        message = "Hmm don't recognize that mood, but I hope you are okay";
    }
    response.textContent = message;
});
const title = document.getElementById("title");
const button = document.getElementById("changerBtn");
button.addEventListener("click", () =>{
    title.textContent = "You just changed this text with Javascript!";
    title.style.color = "purple";
});
const nameE1 = document.getElementById("namer");
const roleE1 = document.getElementById("role");
const imgE1 = document.getElementById("profileImg");
const btn = document.getElementById("changeBtn");
const profiles = [
    {
        name: "Adebanke",
        role: "Front-End Developer (in training)",
        img: "banke.jpg",
    },
    {
        name: "Lenny",
        role: "UI/UX Designer",
        img: "f.jpg",
    },
    {
        name: "Tee",
        role: "Team Lead & Mentor",
        img: "c.jpg",
    }
];
let current = 0;
btn.addEventListener("click", ()=>{
    current = (current + 1) % profiles.length;
    nameE1.textContent = profiles[current].name;
    roleE1.textContent = profiles[current].role;
    imgE1.setAttribute("src", profiles[current].img);
    imgE1.classList.add("rotate");
    setTimeout(()=> imgE1.classList.remove("rotate"), 500);
});
const style = document.createElement("style");
style.innerHTML = `
   .rotate {
    transform: rotateY(360deg);
    transition: transform 0.5s ease;
   }
 `;
 document.head.appendChild(style);
 const mainTitle = document.getElementById("mainTitle");
 const box = document.getElementById("colorBox");
 const activeBtn = document.getElementById("activeBtn");
 const darkBtn = document.getElementById("darkBtn");
const pageBody = document.body;
 activeBtn.addEventListener("click", ()=> {
    box.classList.toggle("active");
    if (box.classList.contains("active")) {
        mainTitle.textContent = "Active Mode";
        activeBtn.textContent = "Deactivate Mode";
    } else {
        mainTitle.textContent = "Default Mode";
        activeBtn.textContent = "Activate Mode";
    }
 });  
 darkBtn.addEventListener("click", ()=> {
    pageBody.classList.toggle("dark-mode");
    if (pageBody.classList.contains("dark-mode")) {
        mainTitle.textContent = "Dark Mode";
        darkBtn.textContent = "Switch to Light Mode";
    } else {
        mainTitle.textContent = "Light Mode";
        darkBtn.textContent = "Switch to Dark Mode"
    }
 });
 const textDisplay = document.getElementById("textDisplay");
 const newTextInput = document.getElementById("newText");
 const updateTextBtn = document.getElementById("updateTextBtn");
 const redBtn = document.getElementById("redBtn");
 const blueBtn = document.getElementById("blueBtn");
 const boldBtn = document.getElementById("boldBtn");
 const italicBtn = document.getElementById("italicBtn");
 const resetBtn = document.getElementById("resetBtn");
 updateTextBtn.addEventListener("click", () =>{
    const newText = newTextInput.value.trim();
    if (newText !== "") {
        textDisplay.textContent = newText;
        newTextInput.value = "";
    } else {
        alert("Please enter some text!");
    }
 });
 redBtn.addEventListener("click", ()=> textDisplay.style.color = "red");
 blueBtn.addEventListener("click", ()=> textDisplay.style.color = "blue");
 boldBtn.addEventListener("click", ()=> textDisplay.style.fontWeight = "bold");
 italicBtn.addEventListener("click", ()=> textDisplay.style.fontStyle = "italic");
 resetBtn.addEventListener("click", ()=> {
    textDisplay.textContent = "Hello Adebanke! Let's style this text.";
    textDisplay.style.color = "black";
    textDisplay.style.fontWeight = "normal";
    textDisplay.style.fontStyle = "normal";
 });
 const toggleButton = document.getElementById("toggleTheme");
 const greeting = document.getElementById("welcome");
 const greetBtn = document.getElementById("personalGreet");
const personalBody = document.body;
 toggleButton.addEventListener("dblclick", ()=> {
    document.body.classList.toggle("blue-mode");
 });
 greeting.addEventListener("mouseover", ()=>{
    greeting.style.backgroundColor = "yellow";
 });
 greeting.addEventListener("mouseout", ()=>{
    greeting.style.backgroundColor = "transparent";
 });
 greetBtn.addEventListener("click", () =>{
    const name = prompt("Enter your name:");
    if (name) {
        greeting.innerText = `Welcome, ${name}!✨`;
    }
 });
 const taskInput = document.getElementById("taskInput");
 const addTaskBtn = document.getElementById("addTaskBtn");
 const taskList = document.getElementById("taskList");
 function addTask() {
    const taskText =taskInput.value.trim();
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }
    const li = document.createElement("li");
    li.innerText = taskText;
    li.addEventListener("click", ()=>{
        li.classList.toggle("done");
    });
    li.addEventListener("dblclick", ()=> {
        taskList.removeChild(li);
    });
    taskList.appendChild(li);
    taskInput.value = "";
}
    addTaskBtn.addEventListener("click", addTask);
    taskInput.addEventListener("keydown", (event)=>{
        if(event.key === "Enter") {
            addTask();
        }
    });