import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsOptional, IsInt } from "@nestjs/class-validator";

export class TaskDto {
    @ApiProperty({ example: 'Implementar login', description: 'Título de la tarea' })
    @IsString()
    title: string;

    @ApiProperty({ example: 'Crear la funcionalidad de login con JWT', required: false })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiProperty({ example: 1, description: 'ID del usuario que crea la tarea' })
    @IsInt()
    createdBy: number;

    @ApiProperty({ example: 1, description: 'ID del usuario a quien se asigna la tarea' })
    @IsInt()
    assignedTo: number

    @ApiProperty({ example: 1, description: 'ID del proyecto asociado' })
    @IsInt()
    projectId: number;
}

export class TasksFilterDto {
    @ApiProperty({ example: 'Implementar login', description: 'Título de la tarea', required: false })
    @IsOptional()
    @IsString()
    title?: string;

    @ApiProperty({ example: 1, description: 'ID del usuario que crea la tarea', required: false })
    @IsOptional()
    @IsInt()
    createdBy?: number;

    @ApiProperty({ example: 1, description: 'ID del usuario a quien se asigna la tarea', required: false })
    @IsOptional()
    @IsInt()
    assignedTo?: number;

    @ApiProperty({ example: 1, description: 'ID del proyecto asociado', required: false })
    @IsOptional()
    @IsInt()
    projectId?: number;
}