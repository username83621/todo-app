import { format } from "date-fns";


export function createTodo(title, description, dueDate, priority) {
  return {
    id: crypto.randomUUID(),
    title,
    description,
    dueDate,
    priority,
    completed: false,

    toggleComplete() {
      this.completed = !this.completed;
    },

    formattedDate() {
      return format(new Date(this.dueDate), "MMM dd, yyyy");
    }
  };
}