import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { TodoRepository } from './todo.repository';
import { Todo } from './todo.type';
import { randomUUID } from 'crypto';
import { Transaction } from './transaction.type';

const waitFor = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

interface TodoQuery {
  name: string;
  isDone?: boolean;
}

const THROTTLE_IN_MS = 0;
@Controller()
export class TodoController {
  constructor(private readonly todoRepository: TodoRepository) {}

  @Get('/todos')
  async listTodos(): Promise<Todo[]> {
    await waitFor(THROTTLE_IN_MS);
    return this.todoRepository.listTodos();
  }

  @Post('/todos')
  async createTodo(@Body() todo: TodoQuery): Promise<Transaction> {
    await waitFor(THROTTLE_IN_MS);
    if (todo.name.startsWith('KO')) {
      throw new Error(todo.name);
    }
    return this.todoRepository.createTodo({
      id: randomUUID(),
      name: todo.name,
      isDone: todo.isDone ?? false,
      createdAt: new Date(),
    });
  }

  @Put('/todos/:id')
  async updateTodo(
    @Param('id') id: string,
    @Body() todo: Partial<TodoQuery>,
  ): Promise<Transaction> {
    await waitFor(THROTTLE_IN_MS);
    return this.todoRepository.updateTodoById(id, todo);
  }
}
