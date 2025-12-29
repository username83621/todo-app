import { createProject } from "../models/Project";
import { createTodo } from "../models/Todo";


const STORAGE_KEY = "todo-projects";


export function saveData(projects) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}


export function loadData() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return null;

  const parsed = JSON.parse(data);

  return parsed.map(p => {
    const project = createProject(p.name);
    project.id = p.id;

    p.todos.forEach(t => {
      const todo = createTodo(t.title, t.description, t.dueDate, t.priority);
      todo.id = t.id;
      todo.completed = t.completed;
      project.todos.push(todo);
    });

    return project;
  });
}