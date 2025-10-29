import { type KeyboardEvent, useState } from "react";
import { todoCollection } from "./TodoCollection.tsx";

export const CreateTodoFrom = () => {
  const [newTodoName, setNewTodoName] = useState("");
  const onNewTodoKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      todoCollection.insert({
        id: "1",
        createdAt: new Date(),
        name: newTodoName,
        isDone: false,
      });
    }
  };

  return (
    <div>
      <h2>Create a Todo</h2>
      <input
        type="text"
        value={newTodoName}
        onChange={(e) => setNewTodoName(e.target.value)}
        onKeyPress={onNewTodoKeyPress}
      />
    </div>
  );
};
