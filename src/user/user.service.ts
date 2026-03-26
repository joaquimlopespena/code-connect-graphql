import { Injectable } from '@nestjs/common';
import { User } from 'src/generated/prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import type { PrismaClient as PrismaClientType } from 'src/generated/prisma/internal/class';
import { CreateUserInput } from 'src/dtos/input/create-user.input';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(private readonly prismaService: PrismaService) {}
  

  async users(): Promise<User[]> {
    // Cast local apenas para destravar o tipo no editor; o PrismaClient gerado
    // realmente expõe `user` porque existe `model User` no schema.
    const prisma = this.prismaService.prisma as any;
    return prisma.user.findMany();
  }

  async createUser(input: CreateUserInput): Promise<User> {
    const prisma = this.prismaService.prisma as any;

    const existingUser = await prisma.user.findUnique({
      where: {
        email: input.email,
      },
    });

    if (existingUser) {
      throw new Error('User already exists');
    }
    
    return prisma.user.create({
      data: {
        name: input.name,
        email: input.email,
        password: await bcrypt.hash(input.password, 10),
      },
    });
  }

  async findOne(email: string): Promise<User | null> {
    const prisma = this.prismaService.prisma as any;
    return prisma.user.findUnique({
      where: {
        email: email,
      },
    });
  }

  async findById(id: string): Promise<User | null> {
    const prisma = this.prismaService.prisma as any;
    return prisma.user.findUnique({
      where: {
        id: id,
      },
    });
  }

}
