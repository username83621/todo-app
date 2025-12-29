/*
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username83621/todo-app.git
git push -u origin main
*/

import "./styles.css";
import { renderProjects, renderTodos } from "./ui/dom";


renderProjects();
renderTodos();