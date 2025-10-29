export interface Todo {
  id: string;
  createdAt: Date;
  name: string;
  isDone: boolean;
}

export type TodoToEdit = Pick<Todo, "name" | "isDone">;
