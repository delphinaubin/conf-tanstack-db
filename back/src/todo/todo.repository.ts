import { Injectable } from '@nestjs/common';
import { Todo } from './todo.type';
import { PrismaService } from 'src/prisma/prisma.service';
import { Transaction } from './transaction.type';
import { PrismaTransaction } from '../prisma/prisma-transaction.type';

@Injectable()
export class TodoRepository {
  constructor(private readonly prismaService: PrismaService) {}

  private async getTxid(transaction: PrismaTransaction): Promise<number> {
    return transaction.$executeRaw`SELECT txid_current()`;
  }

  async createTodo(todo: Todo): Promise<Transaction> {
    const txid = await this.prismaService.$transaction(async (tx) => {
      const txid = await this.getTxid(tx);
      await tx.todo.create({
        data: {
          name: todo.name,
          isDone: todo.isDone,
          createdAt: todo.createdAt,
          id: todo.id,
        },
      });
      return txid;
    });

    return {
      txid,
    };
  }

  async listTodos(): Promise<Todo[]> {
    const todosInDb = await this.prismaService.todo.findMany();

    return todosInDb.map((prismaTodo) => ({
      id: prismaTodo.id,
      isDone: prismaTodo.isDone,
      createdAt: prismaTodo.createdAt,
      name: prismaTodo.name,
    }));
  }

  async updateTodoById(
    id: string,
    todoToUpdate: { name?: string; isDone?: boolean },
  ): Promise<Transaction> {
    const txid = await this.prismaService.$transaction(async (tx) => {
      await this.prismaService.todo.update({
        data: {
          name: todoToUpdate.name,
          isDone: todoToUpdate.isDone,
        },
        where: {
          id,
        },
      });
      return this.getTxid(tx);
    });

    return { txid };
  }
}
