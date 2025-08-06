import { Type } from "@nestjs/class-transformer";
import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsOptional, IsString, Matches, MaxLength, MinLength } from "@nestjs/class-validator";

export class UserDto {
  @ApiProperty({
    description: 'Id del usuario',
    example: 1,
    type: Number
  })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  id?: number;
    
  @ApiProperty({
    description: 'Nombre del usuario',
    example: "Manuel Blanco",
    type: String
  })
  @IsString()    
  name: string;
    
  @ApiProperty({
    description: 'Correo electronico del usuario',
    example: "manuelvalentin1999@gmail.com",
    type: String
  })
  @IsString()    
  email: string;

  @ApiProperty({
    description: 'Contraseña del usuario',
    minLength: 6,
    maxLength: 50,
  })
  @IsOptional()
  @IsString()
  @MinLength(6)
  @MaxLength(50)
  @Matches(/(?:(?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/, {
    message:
    'The password must have a Uppercase, lowercase letter and a number',
  })
  password?: string;
} 