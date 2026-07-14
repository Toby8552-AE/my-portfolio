// Academic Planner
// Keeps a list of task objects: { text, priority, done }
// and saves that list to localStorage so it survives a page reload.

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskPriority = document.getElementById("task-priority");
const taskList = document.getElementById("task-list");
const taskSummary = document.getElementById("task-summary");

let tasks = loadTasks();

function loadTasks() {
  const saved = localStorage.getItem("andem-tasks");
  return saved ? JSON.parse(saved) : [];
}

function saveTasks() {
  localStorage.setItem("andem-tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function (task, index) {
    const li = document.createElement("li");
    if (task.done) {
      li.classList.add("completed");
    }

    const leftSide = document.createElement("div");
    leftSide.classList.add("task-left");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", function () {
      tasks[index].done = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const taskText = document.createElement("span");
    taskText.classList.add("task-text");
    taskText.textContent = task.text + " (" + task.priority + ")";

    leftSide.appendChild(checkbox);
    leftSide.appendChild(taskText);

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    li.appendChild(leftSide);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });

  updateSummary();
}

function updateSummary() {
  const total = tasks.length;
  const completed = tasks.filter(function (task) {
    return task.done;
  }).length;

  taskSummary.textContent = total === 0
    ? "No tasks yet. Add one above."
    : completed + " of " + total + " tasks completed.";
}

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const text = taskInput.value.trim();
  if (text === "") {
    return;
  }

  tasks.push({
    text: text,
    priority: taskPriority.value,
    done: false
  });

  saveTasks();
  renderTasks();

  taskInput.value = "";
  taskInput.focus();
});

renderTasks();
