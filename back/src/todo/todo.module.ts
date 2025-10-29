import { Module } from '@nestjs/common';
import { TodoRepository } from './todo.repository';
import { TodoController } from './todo.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [TodoController],
  providers: [TodoRepository],
  exports: [],
})
export class TodoModule {}
