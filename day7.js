const form = document.getElementById("signupForm");
const message = document.getElementById("message");
form.addEventListener("submit", function(e){
    e.preventDefault();
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();
    if (username === "" || email === "" || password === "") {
        message.textContent = "All fields are required!";
        message.style.color = "red";
        return;
    }
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        message.textContent = "Please enter a valid email address.";
        message.style.color = "red";
        return;
    }
    if (password.length < 6) {
        message.textContent = "Password must be at least 6 characters.";
        message.style.color = "red";
        return;
    }
    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match!";
        message.style.color = "red";
        return;
    }
    message.textContent = `Welcome, ${username}! Signup successful.`;
    message.style.color = "green";
});
const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("contactName");
const emailInput = document.getElementById("contactEmail"); 
const messageInput = document.getElementById("contactMessage");
const successMessage = document.getElementById("successMessage");
function showError (input, message) {
    const error = document.getElementById(`${input.id}Error`);
    error.textContent = message;
    input.style.borderColor = "red";
}
function showSuccess(input) {
    const error = document.getElementById(`${input.id}Error`);
    error.textContent = "";
    input.style.borderColor = "green";
}
nameInput.addEventListener("input", ()=>{
    nameInput.value.trim().length < 3
    ? showError(nameInput, "Name must be at least 3 characters")
    : showSuccess(nameInput);
});
emailInput.addEventListener("input", ()=> {
    const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    !emailInput.value.match(pattern)
    ? showError(emailInput, "Enter a valid email")
    : showSuccess(emailInput);
});
messageInput.addEventListener("input", () => {
    messageInput.value.trim().length < 10
    ? showError(messageInput, "Message must be at least 10 characters")
    : showSuccess(messageInput);
});
contactForm.addEventListener("submit", (e) =>{
    e.preventDefault();
    if (
        nameInput.value.trim().length >= 3 &&
        emailInput.value.match(/^[^ ]+@[^ ]+\.[a-z]{2,3}$/) &&
        messageInput.value.trim().length >= 10
    ) {
        successMessage.textContent = "Form submitted successfully!";
        contactForm.reset();
        [nameInput, emailInput, messageInput].forEach((input) => {
            input.style.borderColor ="#ccc"; 
        });
    } else {
        successMessage.textContent = "";
        alert("Please fix errors before submitting!");
    }
});
const addBtn = document.getElementById("addBtn");
const removeBtn = document.getElementById("removeBtn");
const itemList = document.getElementById("itemList");
const input = document.getElementById("itemInput");
addBtn.addEventListener("click", () => {
    const value = input.value.trim();
    if (value === "") {
        alert("Please enter an item!");
        return;
    }
    const li = document.createElement("li");
    li.textContent = value;
    li.addEventListener("dblclick", () => {
        const newValue = prompt("Edit your task:", li.textContent);
        if (newValue && newValue.trim() !== "") {
            li.textContent = newValue.trim();
        }
    });
    li.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        li.classList.add("fade-out");
        setTimeout(() => li.remove(), 400);
        showNotification("Item removed");
    });
    itemList.appendChild(li);
    input.value = "";
});
removeBtn.addEventListener("click", () => {
    const lastItem = itemList.lastElementChild;
    if (lastItem) {
        lastItem.classList.add("fade-out");
        setTimeout(() => lastItem.remove(), 400);
        showNotification("Last item removed");
    } else {
        alert("No more items to remove!");
    }
});
function showNotification(text) {
    notification.textContent = text;
    notification.classList.add("show");
    setTimeout(()=> notification.classList.remove("show"), 2000);
}