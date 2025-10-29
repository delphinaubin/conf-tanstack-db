import { NotDoneTodoList } from "./NotDoneTodoList.tsx";
import { DoneTodoList } from "./DoneTodoList.tsx";
import { CreateTodoFrom } from "./CreateTodoFrom.tsx";

export const TanstackQueryTodoList = () => {
  return (
    <>
      <h1>Tanstack query </h1>

      <CreateTodoFrom />
      <NotDoneTodoList />
      <DoneTodoList />
    </>
  );
};
