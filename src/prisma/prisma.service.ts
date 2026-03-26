import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { PrismaClient as PrismaClientCtor } from 'src/generated/prisma/client';
import type { PrismaClient as PrismaClientType } from 'src/generated/prisma/client';

@Injectable()
export class PrismaService implements OnModuleDestroy {
  public readonly prisma: PrismaClientType;

  constructor(config: ConfigService) {
    const url = config.get<string>('DATABASE_URL');
    if (!url) throw new Error('DATABASE_URL is not defined');

    const adapter = new PrismaBetterSqlite3({ url });
    this.prisma = new PrismaClientCtor({ adapter });
  }

  async onModuleDestroy() {
    await this.prisma.$disconnect();
  }
}
