const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const clearAllBtn = document.getElementById("clearAllBtn");
addTaskBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }
    const li = document.createElement("li");
    li.innerHTML = `
    <span>${taskText}</span>
    <button class = "deleteBtn">❌</button>
    `;
    li.querySelector("span").addEventListener("click", () => {
        li.classList.toggle("completed");
    });
    li.querySelector(".deleteBtn").addEventListener("click", () => {
        li.remove();
    });
    taskList.appendChild(li);
    taskInput.value = "";
});
clearAllBtn.addEventListener("click", ()=> {
    if (confirm("Are you sure you want to clear all tasks?")) {
        taskList.innerHTML = "";
    }
});