import { createTodo } from "../models/Todo";
import { createProject } from "../models/Project";
import { saveData, loadData } from "./storage";


let projects = loadData() || [createProject("Default")];
let currentProjectId = projects[0].id;


function getCurrentProject() {
  return projects.find(p => p.id === currentProjectId);
}


function setCurrentProjectId(id) {
  currentProjectId = id;
}


function addProject(name) {
  projects.push(createProject(name));
  saveData(projects);
}


function addTodo(data) {
  const todo = createTodo(...data);
  getCurrentProject().addTodo(todo);
  saveData(projects);
}


function deleteTodo(todoId) {
  getCurrentProject().removeTodo(todoId);
  saveData(projects);
}


export {
  projects,
  getCurrentProject,
  setCurrentProjectId,
  addProject,
  addTodo,
  deleteTodo
};