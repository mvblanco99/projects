import { PrismaClient } from 'generated/prisma';
import { Injectable, OnModuleInit } from '@nestjs/common';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    // Conecta la base de datos al iniciar el módulo
    await this.$connect();
  }

}