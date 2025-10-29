import { NotDoneTodoList } from "./NotDoneTodoList.tsx";
import { DoneTodoList } from "./DoneTodoList.tsx";
import { CreateTodoFrom } from "./CreateTodoFrom.tsx";

// TODO reprendre ici 👉 https://tanstack.com/db/latest/docs/collections/electric-collection
export const ElectricTodoList = () => {
  return (
    <>
      <h1>Electric DB</h1>

      <CreateTodoFrom />
      <NotDoneTodoList />
      <DoneTodoList />
    </>
  );
};
