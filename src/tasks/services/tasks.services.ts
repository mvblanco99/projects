import { TaskDto, TasksFilterDto } from "../dtos";
import { PrismaService } from '../../prisma/services/prisma.service';
import { ConflictException, Injectable, Logger } from "@nestjs/common";
import { Prisma } from "generated/prisma";

@Injectable()
export class TasksService {
    private readonly logger = new Logger(TasksService.name);
    constructor(
        private readonly prismaService: PrismaService
    ) {}

    async getTasks(filters: TasksFilterDto) {
        const { assignedTo, createdBy, projectId, title} = filters; 
        const where: Prisma.TaskWhereInput = {};

        if(assignedTo){
            where.assignedTo = Number(assignedTo)
        }

        if(createdBy){
            where.createdBy = Number(createdBy)
        }

        if(projectId){
            where.projectId = Number(projectId)
        }

        if(title){
            where.title = {
                contains: title
            }
        }
        
        return await this.prismaService.task.findMany({
            where,
            include:{
                assignedUser:true,
                createdUser:true, 
                project:true
            }
        });
    }

    async createTask(taskDto: TaskDto) {
        try {
            const { title } = taskDto;
            const task = await this.prismaService.task.findFirst({
                where: { title: title },
            });
            if (task) throw new ConflictException('La tarea ya existe');
            return await this.prismaService.task.create({
                data: {
                    ...taskDto,
                }
            });
        } catch (error) {
            this.logger.error('Error creating task', error);
            throw error;
        }
    }
}