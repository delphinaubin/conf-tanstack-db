import { createCollection } from "@tanstack/react-db";
import { electricCollectionOptions } from "@tanstack/electric-db-collection";
import { TodoApi } from "../api/TodoApi.ts";
import z from "zod";

const API_BASE_URL = "http://localhost:3000/v1/shape";

const todoSchema = z.object({
  id: z.string(),
  name: z.string(),
  is_done: z.boolean(),
  created_at: z.string(),
});

export type ElectricTodo = z.infer<typeof todoSchema>;

export const electricTodoCollection = createCollection(
  electricCollectionOptions({
    shapeOptions: {
      url: API_BASE_URL,
      params: {
        table: '"Todo"',
      },
    },
    schema: todoSchema,
    getKey: (todo: ElectricTodo) => todo.id,
    onUpdate: async ({ transaction }) => {
      const { original, modified } = transaction.mutations[0];
      return TodoApi.update(original.id, {
        name: modified.name,
        isDone: modified.is_done,
      });
    },
    onInsert: async ({ transaction }) => {
      const { modified } = transaction.mutations[0];
      return TodoApi.create({
        name: modified.name,
        isDone: modified.is_done,
      });
    },
  }),
);
