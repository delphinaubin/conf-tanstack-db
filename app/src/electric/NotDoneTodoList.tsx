import { eq, useLiveQuery } from "@tanstack/react-db";
import { type ElectricTodo, electricTodoCollection } from "./ElectricTodoCollection.tsx";

let nbRender = 0;
export const NotDoneTodoList = () => {
  nbRender++;
  // Live query that updates automatically when data changes
  const { data: todos, isLoading: isTodosLoading } = useLiveQuery((q) =>
    q
      .from({ todo: electricTodoCollection })
      .where(({ todo }) => eq(todo.is_done, false))
      .orderBy(({ todo }) => todo.created_at, "desc"),
  );

  const toggleTodo = (todo: ElectricTodo) => {
    // Instantly applies optimistic state, then syncs to server
    electricTodoCollection.update(todo.id, (draft) => {
      draft.is_done = !draft.is_done;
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
