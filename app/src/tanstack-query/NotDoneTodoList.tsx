import { eq, useLiveQuery } from "@tanstack/react-db";
import { todoCollection } from "./TodoCollection.tsx";
import type { Todo } from "../api/Todo.tsx";

let nbRender = 0;
export const NotDoneTodoList = () => {
  nbRender++;
  // Live query that updates automatically when data changes
  const { data: todos, isLoading: isTodosLoading } = useLiveQuery((q) =>
    q
      .from({ todo: todoCollection })
      .where(({ todo }) => eq(todo.isDone, false))
      .orderBy(({ todo }) => todo.createdAt, "desc"),
  );

  const toggleTodo = (todo: Todo) => {
    // Instantly applies optimistic state, then syncs to server
    todoCollection.update(todo.id, (draft) => {
      draft.isDone = !draft.isDone;
    });
  };

  return (
    <>
      <h2>🫵 Todo({nbRender})</h2>
      <ul>
        {isTodosLoading
          ? "Loading..."
          : todos.map((todo) => (
              <li key={todo.id} onClick={() => toggleTodo(todo)}>
                {todo.name}
              </li>
            ))}
      </ul>
    </>
  );
};
