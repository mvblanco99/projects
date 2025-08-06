import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { UserModule } from './users/user.module';
import { ProjectsModule } from './projects/projects.module';
import { TasksModule } from './tasks/tasks.module';


@Module({
  imports: [PrismaModule, UserModule, ProjectsModule, TasksModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
