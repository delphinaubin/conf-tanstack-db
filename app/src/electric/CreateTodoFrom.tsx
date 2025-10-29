import { type KeyboardEvent, useState } from "react";
import { electricTodoCollection } from "./ElectricTodoCollection.tsx";

export const CreateTodoFrom = () => {
  const [newTodoName, setNewTodoName] = useState("");
  const onNewTodoKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      electricTodoCollection.insert({
        id: `${Date.now()}`,
        created_at: new Date().toISOString(),
        name: newTodoName,
        is_done: false,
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
