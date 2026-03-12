let addTaskBtn = document.getElementById("addTask");
let taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", addTask);

function addTask(){

let taskText = document.getElementById("taskInput").value;
let priority = document.getElementById("priority").value;

if(taskText === "") return;

let li = document.createElement("li");

let span = document.createElement("span");
span.textContent = taskText + " (" + priority + ")";

if(priority === "High") span.classList.add("high");
if(priority === "Medium") span.classList.add("medium");
if(priority === "Low") span.classList.add("low");

span.addEventListener("click", function(){
span.classList.toggle("completed");
});

let deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";

deleteBtn.addEventListener("click", function(){
li.remove();
});

li.appendChild(span);
li.appendChild(deleteBtn);

taskList.appendChild(li);

document.getElementById("taskInput").value = "";

}

document.getElementById("showAll").addEventListener("click", function(){

let tasks = document.querySelectorAll("#taskList li");

tasks.forEach(task => task.style.display="flex");

});

document.getElementById("showCompleted").addEventListener("click", function(){

let tasks = document.querySelectorAll("#taskList li");

tasks.forEach(task => {

let text = task.querySelector("span");

if(text.classList.contains("completed"))
task.style.display="flex";
else
task.style.display="none";

});

});

document.getElementById("showPending").addEventListener("click", function(){

let tasks = document.querySelectorAll("#taskList li");

tasks.forEach(task => {

let text = task.querySelector("span");

if(!text.classList.contains("completed"))
task.style.display="flex";
else
task.style.display="none";

});

});
