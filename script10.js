const taskInput = document.getElementById("taskInput");
const prioritySelect = document.getElementById("prioritySelect");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.querySelector("#taskList");
const messageArea = document.querySelector("#messageArea");
const pendingCount = document.getElementById("pendingCount");

function updateCounter() {
  const remaining = taskList.querySelectorAll("li:not(.done)").length;
  pendingCount.textContent = remaining;
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) {
    messageArea.textContent = "Please enter a task";
    return;
  }

  const li = document.createElement("li");
  li.classList.add(prioritySelect.value);

  const taskText = document.createElement("span");
  taskText.textContent = text;

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.textContent = "Delete";

  // Task 5: Double-click on the task item to toggle completed/incomplete
  li.addEventListener("dblclick", () => {
    li.classList.toggle("done");
    updateCounter();
  });

  // Task 4: Remove task on Delete click
  deleteBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    event.target.parentElement.remove();
    messageArea.textContent = "Task deleted";
    updateCounter();
  });

  // Task 6: Highlight task on mouseover / mouseout
  li.addEventListener("mouseover", () => {
    li.classList.add("highlight");
  });

  li.addEventListener("mouseout", () => {
    li.classList.remove("highlight");
  });

  li.appendChild(taskText);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  taskInput.value = "";
  messageArea.textContent = "Task added";
  updateCounter();
}

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

updateCounter();