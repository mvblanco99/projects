import { Type } from "@nestjs/class-transformer";
import { IsInt, IsString } from "@nestjs/class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class ProjectsDto {
    @ApiProperty({
        description: 'Nombre del proyecto',
        example: "Proyecto 1",
        type: String
    })
    @IsString() 
    name: string;

    @ApiProperty({
        description: 'Id del usuario',
        example: 1,
        type: Number
    })
    @Type(() => Number)
    @IsInt()
    createdBy: number;
}

export class ProjectFiltersDto {
    @ApiProperty({
        description: 'Nombre del proyecto',
        example: "Proyecto 1",
        type: String,
        required: false
    })
    @IsString()
    name?: string;

    @ApiProperty({
        description: 'Id del usuario',
        example: 1,
        type: Number,
        required: false
    })
    @Type(() => Number)
    @IsInt()
    createdBy?: number;

    @ApiProperty({
        description: 'Id del usuario',
        example: 1,
        type: Number,
        required: false
    })
    @Type(() => Number)
    @IsInt()
    assignedTo?: number;


}
