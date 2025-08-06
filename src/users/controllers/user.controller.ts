import { Get, Controller, Post, Body } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { UserService } from '../services/user.service';
import { UserDto } from "../dtos";

@ApiTags('users')
@Controller('users')
export class UserController {
    constructor(
        private readonly userService: UserService
    ){}

    @Get()
    @ApiOperation({
        summary: 'Get all users',
    })
    async getUsers(){
        return this.userService.getUsers();
    }

    @Post('create')
    @ApiOperation({
        summary: 'Create a new user',
    })
    async createUser(@Body() body: UserDto) {
        return this.userService.createUser(body);
    }
    
}
