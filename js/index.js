const todoBtn = document.getElementById("addBtn");
const deleteBtn = document.getElementById("deleteBtn");
const todoInput = document.getElementById("todoInput");
const todoSelect = document.getElementById("todoSelect");
const todoList = document.getElementById("todoList");
let todos = JSON.parse(localStorage.getItem("todos")) || [];

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}
function addTodo() {
  const text = todoInput.value.trim();

  if (!text) {
    alert("Please enter a todo");
    return;
  }
  if (todoSelect.value.trim() === "") {
    alert("Please select an category");
    return;
  }

  const todo = {
    id: Date.now(),
    text,
    category: todoSelect.value.trim(),
    completed: false,
  };
  todoClass = todo.category;
  todos.push(todo);

  renderTodos();

  todoInput.value = "";
  todoSelect.value = "";
  saveTodos();
}
function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  renderTodos();
  saveTodos();
}
let obj = {
  Personal: "personal",
  "Books To Read": "book",
  "To Buy": "buy",
};
function getClass(category) {
  return obj[category] || "";
}
function renderTodos() {
  todoList.innerHTML = "";

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.classList.add("todo-item");
    li.classList.add("uncompleted-list");

    const content = document.createElement("div");
    content.classList.add("todo-content");

    const title = document.createElement("div");
    title.classList.add("todo-title");

    if (todo.completed) {
      title.classList.add("completed");

      li.classList.add("completed-list");
      li.classList.remove("uncompleted-list");
    }
    li.innerHTML = `${todo.completed ? '<span class="tick">✓</span>' : ""}`;

    title.innerHTML = `${todo.text}`;

    const category = document.createElement("small");
    category.classList.add("todo-category");
    category.classList.add(getClass(todo.category));
    category.textContent = `${todo.category}`;

    content.appendChild(category);
    content.appendChild(title);

    /*
            Click todo to toggle complete
        */
    li.addEventListener("click", () => {
      toggleTodo(todo.id);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.textContent = "X";

    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteTodo(todo.id);
    });

    li.appendChild(content);
    li.appendChild(deleteBtn);

    todoList.appendChild(li);
  });
}

function toggleTodo(id) {
  todos = todos.map((todo) => {
    if (todo.id === id) {
      return {
        ...todo,
        completed: !todo.completed,
      };
    }

    return todo;
  });

  saveTodos();
  renderTodos();
}

todoBtn.addEventListener("click", addTodo);

todoInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTodo();
  }
});
renderTodos();
