(function () {
  "use strict";

  const STORAGE_KEY = "todosimple-tasks";

  const form = document.getElementById("addForm");
  const input = document.getElementById("taskInput");
  const list = document.getElementById("taskList");
  const emptyState = document.getElementById("emptyState");
  const taskCount = document.getElementById("taskCount");

  /** @type {{ id: string, text: string, done: boolean }[]} */
  let tasks = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (t) =>
          t &&
          typeof t.id === "string" &&
          typeof t.text === "string" &&
          typeof t.done === "boolean"
      );
    } catch {
      return [];
    }
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  function uid() {
    return crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random();
  }

  function updateCount() {
    const n = tasks.length;
    taskCount.textContent = n === 0 ? "0 tâche" : n === 1 ? "1 tâche" : `${n} tâches`;
  }

  function toggleEmpty() {
    emptyState.classList.toggle("visible", tasks.length === 0);
  }

  function render() {
    list.innerHTML = "";
    tasks.forEach((task) => {
      const li = document.createElement("li");
      li.className = "task-item" + (task.done ? " completed" : "");
      li.dataset.id = task.id;

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "task-check";
      checkbox.checked = task.done;
      checkbox.setAttribute("aria-label", task.done ? "Marquer comme non terminée" : "Marquer comme terminée");

      const label = document.createElement("label");
      label.className = "task-label";
      label.htmlFor = "t-" + task.id;
      label.textContent = task.text;

      checkbox.id = "t-" + task.id;

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn-delete";
      delBtn.textContent = "Supprimer";
      delBtn.setAttribute("aria-label", "Supprimer la tâche");

      delBtn.addEventListener("click", () => removeTask(task.id));
      checkbox.addEventListener("change", () => toggleDone(task.id, checkbox.checked));

      li.append(checkbox, label, delBtn);
      list.appendChild(li);
    });

    updateCount();
    toggleEmpty();
  }

  function addTask(text) {
    const trimmed = text.trim();
    if (!trimmed) return;
    tasks.push({ id: uid(), text: trimmed, done: false });
    save();
    render();
  }

  function removeTask(id) {
    tasks = tasks.filter((t) => t.id !== id);
    save();
    render();
  }

  function toggleDone(id, done) {
    const t = tasks.find((x) => x.id === id);
    if (t) {
      t.done = done;
      save();
      render();
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    addTask(input.value);
    input.value = "";
    input.focus();
  });

  render();
})();
