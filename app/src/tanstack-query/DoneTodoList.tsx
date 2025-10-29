import { eq, useLiveQuery } from "@tanstack/react-db";
import { todoCollection } from "./TodoCollection.tsx";
import type { Todo } from "../api/Todo.tsx";

let nbRender = 0
export const DoneTodoList = () => {
  nbRender++;
  const { data: doneTodos, isLoading: isDoneTodosLoading } = useLiveQuery((q) =>
    q
      .from({ todo: todoCollection })
      .where(({ todo }) => eq(todo.isDone, true))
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
      <h2>✅ Done({nbRender})</h2>
      <ul>
        {isDoneTodosLoading
          ? "Loading..."
          : doneTodos.map((todo) => (
              <li key={todo.id} onClick={() => toggleTodo(todo)}>
                {todo.name}
              </li>
            ))}
      </ul>
    </>
  );
};
