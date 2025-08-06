import { UserDto } from "../dtos/user.dto";
import { PrismaService } from '../../prisma/services/prisma.service';
import { ConflictException, Injectable, Logger } from "@nestjs/common";

@Injectable()
export class UserService{
    private readonly logger = new Logger(UserService.name);
    constructor(
        private readonly prismaService: PrismaService
    ) {}

    async getUsers() {
       return await this.prismaService.user.findMany() 
    }

    async createUser(userDto: UserDto) {
        try {
            const { email, name } = userDto
            const user = await this.prismaService.user.findFirst({
                where: { email: email.toLowerCase() },
            });
            if (user) throw new ConflictException('Usuario ya existe');
            return await this.prismaService.user.create({
                data: {
                    email,
                    name,
                }
            })
        } catch (error) {
          this.logger.error('Error creating user', error);
          throw error
        }
    }
}