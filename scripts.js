<<<<<<< HEAD
console.log("JavaScript Loaded");

let newParagraph = document.createElement("p");
console.log("Created element:", newParagraph);

newParagraph.textContent = "This paragraph was created using JavaScript!";
newParagraph.style.color = "blue";
console.log("Modified element:", newParagraph);


newParagraph.classList.add("pending");
console.log("Added class 'pending'");

console.log("Has class 'pending'?",
    newParagraph.classList.contains("pending"));

newParagraph.classList.toggle("pending");
console.log("Toggled class 'pending'");


let outputDiv = document.getElementById("output");

outputDiv.appendChild(newParagraph);
console.log("Paragraph appended to output div");


function addTask() {

    let input = document.getElementById("task-input");
    let taskText = input.value.trim();

    console.log("Task entered:", taskText);

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = taskText;

    li.classList.add("pending");

    li.onclick = function() {
        toggleTask(li);
    };

    document.getElementById("todo-list").appendChild(li);

    input.value = "";

    updateStats();
}

function toggleTask(taskItem) {
    taskItem.classList.toggle("done");
    taskItem.classList.toggle("pending");

    console.log("Task toggled:", taskItem.textContent);

    updateStats();
}

function updateStats() {
    let tasks = document.querySelectorAll("#todo-list li");
    let completed = document.querySelectorAll("#todo-list li.done");

    console.log("Total tasks:", tasks.length);
    console.log("Completed tasks:", completed.length);
=======
console.log("JavaScript Loaded");

let newParagraph = document.createElement("p");
console.log("Created element:", newParagraph);

newParagraph.textContent = "This paragraph was created using JavaScript!";
newParagraph.style.color = "blue";
console.log("Modified element:", newParagraph);


newParagraph.classList.add("pending");
console.log("Added class 'pending'");

console.log("Has class 'pending'?",
    newParagraph.classList.contains("pending"));

newParagraph.classList.toggle("pending");
console.log("Toggled class 'pending'");


let outputDiv = document.getElementById("output");

outputDiv.appendChild(newParagraph);
console.log("Paragraph appended to output div");


function addTask() {

    let input = document.getElementById("task-input");
    let taskText = input.value.trim();

    console.log("Task entered:", taskText);

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = taskText;

    li.classList.add("pending");

    li.onclick = function() {
        toggleTask(li);
    };

    document.getElementById("todo-list").appendChild(li);

    input.value = "";

    updateStats();
}

function toggleTask(taskItem) {
    taskItem.classList.toggle("done");
    taskItem.classList.toggle("pending");

    console.log("Task toggled:", taskItem.textContent);

    updateStats();
}

function updateStats() {
    let tasks = document.querySelectorAll("#todo-list li");
    let completed = document.querySelectorAll("#todo-list li.done");

    console.log("Total tasks:", tasks.length);
    console.log("Completed tasks:", completed.length);
>>>>>>> d27374a79f6e752d050b39dc299dc4c3b943d7b6
}