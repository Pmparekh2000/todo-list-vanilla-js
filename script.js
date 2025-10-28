document.querySelector(".todo-form").addEventListener("click", (e) => {
  console.log(e);
});

document.addEventListener("DOMContentLoaded", () => {
  const todoForm = document.querySelector(".todo-form");
  const todoInput = document.querySelector(".todo-input");
  const todoSubmit = document.querySelector(".todo-submit");
  const todoList = document.querySelector(".todo-list");
  let editMode = false;
  let editItem = null;

  todoForm.addEventListener("submit", (e) => {
    // Prevents refreshing of page
    e.preventDefault();
    const todoText = todoInput.value.trim();
    if (todoText !== "") {
      if (editItem) {
        editItem.firstChild.textContent = todoText;
        todoSubmit.innerText = "Add Todo";
        editMode = false;
        editItem = null;
      } else {
        // Add todos
        addTodoItem(todoText);
      }
      todoInput.value = "";
    } else {
      alert("Please enter valid task");
    }
  });

  todoList.addEventListener("click", (e) => {
    const { target } = e;
    console.log(e);

    if (target.tagName === "BUTTON") {
      const todoItem = target.parentNode;
      console.log(e);

      if (target.innerText === "❌") {
        // remove is a function provided by HTML to remove a node from DOM.
        todoItem.remove();
      } else if (target.innerText === "📝") {
        editMode = true;
        editItem = todoItem;
        todoSubmit.innerText = "Edit Todo";
        todoInput.value = todoItem.firstChild.textContent;
        todoInput.focus();
      }
    }
  });

  function addTodoItem(todoText) {
    const todoItem = document.createElement("li");
    const editButton = document.createElement("button");
    const removeButton = document.createElement("button");
    todoItem.innerHTML = `<span>${todoText}</span>`;
    editButton.innerText = `📝`;
    removeButton.innerText = "❌";

    todoItem.appendChild(editButton);
    todoItem.appendChild(removeButton);

    todoList.appendChild(todoItem);
  }
});
