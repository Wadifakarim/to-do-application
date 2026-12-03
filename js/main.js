import { getTasks } from "./api.js";
import { renderTasks, showMessage } from "./ui.js";
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
let tasks = [];
async function startApp() {
  showMessage("Loading tasks...");
  try {
    tasks = await getTasks();
    renderTasks(tasks);
  } catch (error) {
    showMessage("Sorry, tasks could not be loaded. Please try again.");
  }
}
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const title = input.value.trim();
  if (title === "") {
    showMessage("Please write a task first.");
    return;
  }
  tasks.unshift({
    id: Date.now(),
    title: title,
    completed: false
  });
  input.value = "";
  renderTasks(tasks);
});
taskList.addEventListener("click", function (event) {
  const button = event.target;
  if (button.tagName !== "BUTTON") return;
  const id = Number(button.dataset.id);
  const action = button.dataset.action;
  if (action === "complete") {
    tasks = tasks.map(task => {
      if (task.id === id) {
        task.completed = !task.completed;
      }
      return task;
    });
  }
  if (action === "delete") {
    tasks = tasks.filter(task => task.id !== id);
  }
  renderTasks(tasks);
});
startApp();
