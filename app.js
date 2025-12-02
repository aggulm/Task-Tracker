const form = document.querySelector("#todoAddForm");
const plusButton = document.querySelector("#todoPlusButton");
const addButton = document.querySelector("#todoAddButton");
const addInput = document.querySelector("#todoName");
const todoList = document.querySelector(".list-group");
const boxInput = document.querySelector(".box-input");
const boxButton = document.querySelector(".box-button");
const deleteItem = document.querySelector(".delete-item");
const sortList = document.querySelector(".sort-list");
const sortDown = document.querySelector("#sortDownGray");
const sortUp = document.querySelector("#sortUpGray");
let index = 0;
let isAsc = true;

runEvents();

function runEvents() {
  addButton.addEventListener("click", addTodo);
  plusButton.addEventListener("click", addPlusButton);
  deleteItem.addEventListener("click", deleteInput);
  deleteItem.addEventListener("mouseenter", turnViolet);
  deleteItem.addEventListener("mouseleave", turnGray);
  form.addEventListener("click", removeTodo);
  form.addEventListener("mouseover", turnVioletLi);
  form.addEventListener("mouseout", turnGrayLi);
  sortDown.addEventListener("mouseenter", turnBlackDown);
  sortDown.addEventListener("mouseleave", turnGrayDown);
  sortUp.addEventListener("mouseenter", turnBlackUp);
  sortUp.addEventListener("mouseleave", turnGrayUp);
  sortDown.addEventListener("click", sortTodos);
  sortUp.addEventListener("click", sortTodos);
}

function addTodo(e) {
  const inputText = addInput.value.trim();
  todoList.style.display = "block";

  index++;
  
  boxInput.style.display = "none";
  if (todoList.style.display === "none" || todoList.children.length === 0) {
    todoList.style.display = "block";
  }
  boxButton.style.marginBottom = ".8rem";
  const div = document.createElement("div");
  div.className = "div-group-item";

  const numberSpan = document.createElement("span");
  numberSpan.className = "todo-number";
  numberSpan.textContent = `${index}.`;

  const li = document.createElement("li");
  li.className = "list-item";
  li.textContent = inputText;

  const a = document.createElement("a");
  a.setAttribute("href", "#");

  const img = document.createElement("img");
  img.setAttribute("src", "./images/gray delete button.svg");
  img.setAttribute("alt", "gray delete button");
  img.setAttribute("class", "delete-li-item");

  a.appendChild(img);
  div.appendChild(numberSpan);
  div.appendChild(li);
  div.appendChild(a);
  todoList.appendChild(div);

  addInput.value = "";

  e.preventDefault();
}

function addPlusButton(e) {
  e.preventDefault();
  boxInput.style.display = "block";
}

function deleteInput() {
  addInput.value = "";
}

function removeTodo(e) {
  if (e.target.className == "delete-li-item") {
    const todo = e.target.parentElement.parentElement;
    todo.remove();
    if (todoList.children.length === 0) {
      todoList.style.display = "none";
      boxInput.style.display = "block";
    }
  }
}

function turnViolet() {
  if (deleteItem.getAttribute("src") === "./images/gray delete button.svg") {
    deleteItem.setAttribute("src", "./images/violet delete button.svg");
    deleteItem.setAttribute("alt", "violet delete button");
  }
}

function turnVioletLi(e) {
  if (e.target.className == "delete-li-item") {
    const todo = e.target;
    if (todo.getAttribute("src") === "./images/gray delete button.svg") {
      todo.setAttribute("src", "./images/violet delete button.svg");
      todo.setAttribute("alt", "violet delete button");
    }
  }
}

function turnGray() {
  if (deleteItem.getAttribute("src") === "./images/violet delete button.svg") {
    deleteItem.setAttribute("src", "./images/gray delete button.svg");
    deleteItem.setAttribute("alt", "gray delete button");
  }
}

function turnGrayLi(e) {
  if (e.target.className == "delete-li-item") {
    const todo = e.target;
    if (todo.getAttribute("src") === "./images/violet delete button.svg") {
      todo.setAttribute("src", "./images/gray delete button.svg");
      todo.setAttribute("alt", "gray delete button");
    }
  }
}

function turnBlackDown() {
  if (sortDown.getAttribute("src") === "./images/down gray.svg") {
    sortDown.setAttribute("src", "./images/down black.svg");
    sortDown.setAttribute("alt", "down black icon");
  }
}

function turnBlackUp() {
  if (sortUp.getAttribute("src") === "./images/up gray.svg") {
    sortUp.setAttribute("src", "./images/up black.svg");
    sortUp.setAttribute("alt", "up black icon");
  }
}

function turnGrayDown() {
  if (sortDown.getAttribute("src") === "./images/down black.svg") {
    sortDown.setAttribute("src", "./images/down gray.svg");
    sortDown.setAttribute("alt", "down gray icon");
  }
}

function turnGrayUp() {
  if (sortUp.getAttribute("src") === "./images/up black.svg") {
    sortUp.setAttribute("src", "./images/up gray.svg");
    sortUp.setAttribute("alt", "up gray icon");
  }
}

function sortTodos() {
  const todos = Array.from(todoList.querySelectorAll(".div-group-item"));

  todos.sort((a, b) => {
    const textA = a.querySelector("li.list-item").textContent.toLowerCase();
    const textB = b.querySelector("li.list-item").textContent.toLowerCase();

    if (textA < textB) return isAsc ? -1 : 1;
    if (textA > textB) return isAsc ? 1 : -1;
    return 0;
  });

  todos.forEach((todo) => todoList.appendChild(todo));
  isAsc = !isAsc;
  sortIcon();
}

function sortIcon() {
  if (!isAsc) {
    sortDown.classList.add("hidden");
    sortUp.classList.remove("hidden");
  } else {
    sortUp.classList.add("hidden");
    sortDown.classList.remove("hidden");
  }
}
