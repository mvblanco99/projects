import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { ProjectFiltersDto, ProjectsDto } from "../dtos";
import { ProjectsService } from "../services";

@ApiTags('projects')
@Controller('projects')
export class ProjectsController {
    constructor(
        private readonly projectsService: ProjectsService
    ){}

    @Get()
    @ApiOperation({
        summary: 'Get all projects',
    })
    async getProjects(@Query() filters: ProjectFiltersDto) {
        return this.projectsService.getProjects(filters);
    }

    @Post('create')
    @ApiOperation({
        summary: 'Create a new project',
    })
    async createProject(@Body() body:ProjectsDto){
        return this.projectsService.createProject(body);
    }
}