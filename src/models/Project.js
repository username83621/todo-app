

export function createProject(name) {
  return {
    id: crypto.randomUUID(),
    name,
    todos: [],
    
    addTodo(todo) {
      this.todos.push(todo);
    },

    removeTodo(todoId) {
      s.todos = this.todos.filter(t => t.id !== todoId);
    }
  };
}