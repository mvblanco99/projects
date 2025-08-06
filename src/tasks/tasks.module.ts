import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/prisma/prisma.module';
import { TasksController } from './controllers';
import { TasksService } from './services';

@Module({
  imports: [PrismaModule],
  controllers: [TasksController],
  providers:[TasksService],
})
export class TasksModule {}