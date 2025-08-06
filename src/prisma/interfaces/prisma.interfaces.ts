import { Prisma, PrismaClient } from 'generated/prisma';
import { DefaultArgs } from '@prisma/client/runtime/library';

export interface TXPrisma
  extends Omit<
    PrismaClient<Prisma.PrismaClientOptions, never, DefaultArgs>,
    '$connect' | '$disconnect' | '$on' | '$transaction' | '$use' | '$extends'
  > {}