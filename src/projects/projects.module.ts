import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/prisma/prisma.module';
import { ProjectsController } from './controllers';
import { ProjectsService } from './services';


@Module({
  imports: [PrismaModule],
  controllers: [ProjectsController],
  providers:[ProjectsService],
})
export class ProjectsModule {}