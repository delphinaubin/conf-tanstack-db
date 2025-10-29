import { createCollection } from "@tanstack/react-db";
import { queryCollectionOptions } from "@tanstack/query-db-collection";
import { queryClient } from "../queryClient.ts";
import { TodoApi } from "../api/TodoApi.ts";
import type { Todo } from "../api/Todo.tsx";

export const todoCollection = createCollection(
  queryCollectionOptions({
    queryClient,
    queryKey: ["todos"],
    queryFn: async (): Promise<Todo[]> => {
      return TodoApi.list();
    },
    getKey: (item) => item.id,
    onUpdate: async ({ transaction }) => {
      const { original, modified } = transaction.mutations[0];
      await TodoApi.update(original.id, {
        name: modified.name,
        isDone: modified.isDone,
      });
    },
    onInsert: async ({ transaction }) => {
      await TodoApi.create(transaction.mutations[0].modified);
    },
  }),
);
