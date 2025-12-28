
var input = document.getElementById("taskInput");
var addBtn = document.getElementById("addBtn");
var taskList = document.getElementById("taskList");


addBtn.addEventListener("click", function () {

    var taskText = input.value;

    if (taskText === "") {
        alert("Please enter your task");
        return;
    }

    
    var taskDiv = document.createElement("div");
    taskDiv.className = "task";

    
    var span = document.createElement("span");
    span.innerText = taskText;

    
    var delBtn = document.createElement("button");
    delBtn.className = "delete";
    delBtn.innerText = "🗑";

    
    delBtn.addEventListener("click", function () {
        taskDiv.remove();
    });

   
    taskDiv.appendChild(span);
    taskDiv.appendChild(delBtn);

    
    taskList.appendChild(taskDiv);

    
    input.value = "";
});
