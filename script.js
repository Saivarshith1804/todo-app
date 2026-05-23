const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";


// SAVE TASKS TO LOCAL STORAGE
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


// RENDER TASKS
function renderTasks() {

  taskList.innerHTML = "";

  let filteredTasks = tasks.filter(task => {

    if (currentFilter === "active") {
      return !task.completed;
    }

    if (currentFilter === "completed") {
      return task.completed;
    }

    return true;
  });

  filteredTasks.forEach(task => {

    const li = document.createElement("li");
    li.className = `task ${task.completed ? "completed" : ""}`;
    li.dataset.id = task.id;

    li.innerHTML = `
      <span>${task.text}</span>

      <div class="task-actions">
        <button class="complete-btn">
          ${task.completed ? "Undo" : "Done"}
        </button>

        <button class="edit-btn">Edit</button>

        <button class="delete-btn">Delete</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}


// ADD TASK
function addTask() {

  const text = taskInput.value.trim();

  if (text === "") return;

  const newTask = {
    id: Date.now(),
    text,
    completed: false
  };

  tasks.push(newTask);

  saveTasks();
  renderTasks();

  taskInput.value = "";
}


// HANDLE TASK ACTIONS USING EVENT DELEGATION
taskList.addEventListener("click", (e) => {

  const li = e.target.closest(".task");

  if (!li) return;

  const id = Number(li.dataset.id);

  const task = tasks.find(task => task.id === id);

  
  // COMPLETE TASK
  if (e.target.classList.contains("complete-btn")) {

    task.completed = !task.completed;
  }


  // DELETE TASK
  if (e.target.classList.contains("delete-btn")) {

    tasks = tasks.filter(task => task.id !== id);
  }


  // EDIT TASK
  if (e.target.classList.contains("edit-btn")) {

    const newText = prompt("Edit your task:", task.text);

    if (newText !== null && newText.trim() !== "") {
      task.text = newText.trim();
    }
  }

  saveTasks();
  renderTasks();
});


// FILTER TASKS
filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    filterButtons.forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    currentFilter = button.dataset.filter;

    renderTasks();
  });
});


// ADD BUTTON EVENT
addBtn.addEventListener("click", addTask);


// ENTER KEY SUPPORT
taskInput.addEventListener("keypress", (e) => {

  if (e.key === "Enter") {
    addTask();
  }
});


// INITIAL RENDER
renderTasks();