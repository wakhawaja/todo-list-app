const inputBox = document.getElementById("input-box");
const addButton = document.getElementById("add-button");
const listContainer = document.querySelector(".list-container");

// Add Task
addButton.addEventListener("click", addTask);

// ENTER key also works
inputBox.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const task = inputBox.value.trim();

  if (task === "") {
    alert("Please enter a task.");
    return;
  }

  // Create LI
  const li = document.createElement("li");
  li.textContent = task;

  // Create delete button (×)
  const deleteBtn = document.createElement("span");
  deleteBtn.innerHTML = "&times;";
  deleteBtn.className = "delete-btn";
  li.appendChild(deleteBtn);

  listContainer.appendChild(li);
  saveData();
  inputBox.value = "";
}

// Check/Uncheck + Delete
listContainer.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("completed");
    saveData();
  }

  if (e.target.classList.contains("delete-btn")) {
    e.target.parentElement.remove();
    saveData();
  }
});

// Save tasks in localStorage
function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);
}

// Load tasks from localStorage
function showTask() {
  const saved = localStorage.getItem("data");
  if (saved) listContainer.innerHTML = saved;
}

showTask();
