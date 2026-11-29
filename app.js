const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");
const emptyState = document.querySelector("#empty-state");
const storageKey = "glassTodoList";

let tasks = [];
let nextTaskId = 1;

// Load and validate saved tasks before rendering the list.
try {
  const savedTasks = localStorage.getItem(storageKey);

  if (savedTasks) {
    const parsedTasks = JSON.parse(savedTasks);
    const isValidTask = (task) =>
      task &&
      Number.isSafeInteger(task.id) &&
      typeof task.text === "string" &&
      typeof task.completed === "boolean";

    if (!Array.isArray(parsedTasks) || !parsedTasks.every(isValidTask)) {
      throw new TypeError("Saved to-do list has an invalid format.");
    }

    tasks = parsedTasks;
    nextTaskId = tasks.reduce((maxId, task) => Math.max(maxId, task.id), 0) + 1;
  }
} catch (error) {
  console.error("Could not load saved tasks from Local Storage.", error);
}

// Persist the in-memory task array so it survives a page reload.
const saveToLocalStorage = () => {
  try {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
  } catch (error) {
    console.error("Could not save tasks to Local Storage.", error);
  }
};

const updateEmptyState = () => {
  emptyState.hidden = tasks.length > 0;
};

const createTaskElement = (task, animate = false) => {
  const listItem = document.createElement("li");
  const taskToggle = document.createElement("button");
  const deleteButton = document.createElement("button");

  listItem.dataset.taskId = task.id;
  listItem.classList.toggle("completed", task.completed);
  if (animate) listItem.classList.add("task-entering");

  taskToggle.type = "button";
  taskToggle.className = "task-toggle";
  taskToggle.dataset.action = "toggle";
  taskToggle.setAttribute("aria-pressed", String(task.completed));
  taskToggle.textContent = task.text;

  deleteButton.type = "button";
  deleteButton.className = "delete-button";
  deleteButton.dataset.action = "delete";
  deleteButton.textContent = "✕";
  deleteButton.setAttribute("aria-label", `Delete task: ${task.text}`);

  listItem.append(taskToggle, deleteButton);
  return listItem;
};

const renderTasks = () => {
  todoList.replaceChildren();

  tasks.forEach((task) => {
    todoList.append(createTaskElement(task));
  });

  updateEmptyState();
};

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = todoInput.value.trim();
  if (!text) return;

  const task = { id: nextTaskId, text, completed: false };
  nextTaskId += 1;
  tasks.push(task);
  saveToLocalStorage();

  todoList.append(createTaskElement(task, true));
  updateEmptyState();

  todoInput.value = "";
  todoInput.focus();
});

// Delegate list actions so newly rendered tasks work without extra listeners.
todoList.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;

  const actionElement = event.target.closest("[data-action]");
  const listItem = actionElement?.closest("li[data-task-id]");
  if (!actionElement || !listItem || listItem.classList.contains("task-deleting")) return;

  const taskId = Number(listItem.dataset.taskId);
  const taskIndex = tasks.findIndex((task) => task.id === taskId);
  if (taskIndex === -1) return;

  if (actionElement.dataset.action === "delete") {
    tasks.splice(taskIndex, 1);
    saveToLocalStorage();

    // Keep the item in the DOM until its exit animation finishes.
    listItem.classList.add("task-deleting");
    listItem.addEventListener(
      "animationend",
      () => {
        listItem.remove();
        updateEmptyState();
      },
      { once: true }
    );
  } else if (actionElement.dataset.action === "toggle") {
    tasks[taskIndex].completed = !tasks[taskIndex].completed;
    listItem.classList.toggle("completed", tasks[taskIndex].completed);
    actionElement.setAttribute("aria-pressed", String(tasks[taskIndex].completed));
    saveToLocalStorage();
  }
});

renderTasks();
