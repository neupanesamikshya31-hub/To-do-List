const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

let totalTasks = 0;

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        addTask();
    }
});

function addTask(){

    const taskText = taskInput.value.trim();

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.classList.add("task");

    li.innerHTML = `
        <div class="left">
            <input type="checkbox" class="check">
            <span class="task-text">${taskText}</span>
        </div>

        <button class="delete-btn">Delete</button>
    `;

    const checkbox = li.querySelector(".check");
    const text = li.querySelector(".task-text");
    const deleteBtn = li.querySelector(".delete-btn");

    checkbox.addEventListener("change", () => {
        text.classList.toggle("completed");
    });

    deleteBtn.addEventListener("click", () => {
        li.remove();
        totalTasks--;
        updateCount();
    });

    taskList.appendChild(li);

    totalTasks++;
    updateCount();

    taskInput.value = "";
}

function updateCount(){
    taskCount.textContent =
        totalTasks + (totalTasks === 1 ? " Task" : " Tasks");
}