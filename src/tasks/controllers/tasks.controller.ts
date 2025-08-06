import { Get, Controller, Post, Body, Query } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { TaskDto, TasksFilterDto } from "../dtos";
import { TasksService } from "../services";

@ApiTags('tasks')
@Controller('tasks')
export class TasksController {
    constructor(
        private readonly tasksService: TasksService
    ){}

    @Get()
    @ApiOperation({
        summary: 'Get all tasks',
    })
    async getTasks(@Query() filters: TasksFilterDto) {
        return this.tasksService.getTasks(filters);
    }

    @Post('create')
    @ApiOperation({
        summary: 'Create a new task',
    })
    async createTask(@Body() body: TaskDto) {
        return this.tasksService.createTask(body);
    }
}