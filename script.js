let totalTasks = 0;
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskcount");

function addtask() {
    const task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.textContent = task;

    li.addEventListener("click", function () {
        li.classList.toggle("completed");
    });

    console.log("Task added:");
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";
    deleteButton.addEventListener("click", function (event) {
        event.stopPropagation();
        li.remove();
        totalTasks--;
        taskCount.textContent = totalTasks;
    });

    li.appendChild(deleteButton);
    taskList.appendChild(li);
    totalTasks++;
    taskCount.textContent = totalTasks;
    taskInput.value = "";
}

taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addtask();
    }
});