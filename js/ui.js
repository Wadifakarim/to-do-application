const taskList = document.getElementById("task-list");
const message = document.getElementById("message");
const count = document.getElementById("count");

export function showMessage(text) {
  message.textContent = text;
}

export function renderTasks(tasks) {
  taskList.innerHTML = "";

  const done = tasks.filter(task => task.completed).length;
  count.textContent = `${done} of ${tasks.length} completed`;

  if (tasks.length === 0) {
    showMessage("No tasks yet. Add your first task.");
    return;
  }

  showMessage("");

  tasks.forEach(task => {
    const item = document.createElement("li");
    const title = document.createElement("span");
    const completeButton = document.createElement("button");
    const deleteButton = document.createElement("button");

    title.textContent = task.title;
    title.className = task.completed ? "task-title completed" : "task-title";

    completeButton.textContent = task.completed ? "Undo" : "Done";
    completeButton.dataset.action = "complete";
    completeButton.dataset.id = task.id;

    deleteButton.textContent = "Delete";
    deleteButton.className = "delete";
    deleteButton.dataset.action = "delete";
    deleteButton.dataset.id = task.id;

    item.append(title, completeButton, deleteButton);
    taskList.append(item);
  });
}
