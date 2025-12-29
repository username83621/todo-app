import * as service from "../logic/todoService";


let projectList = document.querySelector("#projects");
let todoList = document.querySelector("#todos");


if (!projectList) {
  projectList = document.createElement("ul");
  projectList.id = "projects";
  document.body.appendChild(projectList);
}


if (!todoList) {
  todoList = document.createElement("ul");
  todoList.id = "todos";
  document.body.appendChild(todoList);
}


export function renderProjects() {
  projectList.innerHTML = "";
  projectList.className = "clickable gray-bg"

  service.projects.forEach(p => {
    const li = document.createElement("li");
    li.textContent = p.name;

    li.onclick = () => {
      service.setCurrentProjectId(p.id)
      renderTodos();
    };

    projectList.appendChild(li);
  });
}


export function renderTodos() {
  todoList.innerHTML = "";

  service.getCurrentProject().todos.forEach(todo => {
    const li = document.createElement("li");
    li.textContent = `${todo.title} - ${todo.formattedDate()}`;

    li.onclick = () => alert(todo.description);

    todoList.appendChild(li);
  });
}