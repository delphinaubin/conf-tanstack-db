import { eq, useLiveQuery } from "@tanstack/react-db";
import { type ElectricTodo, electricTodoCollection } from "./ElectricTodoCollection.tsx";

let nbRender = 0
export const DoneTodoList = () => {
  nbRender++;
  const { data: doneTodos, isLoading: isDoneTodosLoading } = useLiveQuery((q) =>
    q
      .from({ todo: electricTodoCollection })
      .where(({ todo }) => eq(todo.is_done, true))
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
