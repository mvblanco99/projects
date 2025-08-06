import { BadRequestException, Injectable, Logger } from "@nestjs/common";
import { PrismaService } from "src/prisma/services";
import { ProjectFiltersDto, ProjectsDto } from "../dtos";
import { Prisma } from "generated/prisma";

@Injectable()
export class ProjectsService {
    private readonly logger = new Logger(ProjectsService.name);
    constructor(private readonly prismaService: PrismaService) {}

    async getProjects(filters: ProjectFiltersDto) {
        const { name, createdBy, assignedTo } = filters;
        const where: Prisma.ProjectWhereInput = {};

        if(name){
            where.name = name
        }

        if(createdBy){
            where.createdBy = createdBy
        }
    
        return await this.prismaService.project.findMany({
            where,
            include:{
                user:{
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                },
                tasks:{
                    select: {
                        id: true,
                        title: true,
                        description: true,
                        status: true,
                        createdAt: true,
                        updatedAt: true,
                        createdUser:{
                            select: {
                                id: true,
                                name: true,
                                email: true
                            }
                        },
                        assignedUser:{
                            select: {
                                id: true,
                                name: true,
                                email: true
                            }
                        }
                    }
                }
                
            }
        })
    }

    async createProject(body:ProjectsDto) {
        try {
            const { name, createdBy } = body;

            const user = await this.prismaService.user.findUniqueOrThrow({
                where: { id: createdBy }
            })

            if(!user) throw new BadRequestException('El usuario no existe');

            return await this.prismaService.project.create({
                data: {
                    name,
                    createdBy,
                    
                }
            })
        } catch (error) {
          this.logger.error('Error creating project', error);
          throw error
        }
    }

}