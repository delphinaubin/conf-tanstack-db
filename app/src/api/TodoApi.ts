import type { Todo, TodoToEdit } from "./Todo.tsx";
import type { Transaction } from "./Transaction.ts";

const API_BASE_URL = "http://localhost:3002";
export const TodoApi = {
  async list(): Promise<Todo[]> {
    const response = await fetch(`${API_BASE_URL}/todos`);
    return response.json();
  },

  async update(id: string, todo: TodoToEdit): Promise<Transaction> {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
      headers: {
        "Content-type": "application/json"
      },
      method: "PUT",
      body: JSON.stringify({
        name: todo.name,
        isDone: todo.isDone
      })
    });

    return response.json()

  },

  async create(todo: TodoToEdit): Promise<Transaction> {
    const response = await fetch(`${API_BASE_URL}/todos/`, {
      headers: {
        "Content-type": "application/json"
      },
      method: "POST",
      body: JSON.stringify(todo)
    });
    return response.json();
  }
};
