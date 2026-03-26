import { Injectable } from '@nestjs/common';
import { CreateChannelInput } from './dto/create-channel.input';
import { UpdateChannelInput } from './dto/update-channel.input';
import { PrismaService } from 'src/prisma/prisma.service';



@Injectable()
export class ChannelService {
  constructor(private readonly prismaService: PrismaService) {}

  private get prisma() {
    return this.prismaService.prisma;
  }

  async create(createChannelInput: CreateChannelInput) {
    return this.prisma.channel.create({
      data: {
        name: createChannelInput.name,
        description: createChannelInput.description,
        userId: createChannelInput.userId as string,
      },
    });
  }

  async findAll() {
    return this.prisma.channel.findMany();
  }

  async findOne(id: string) {
    return this.prisma.channel.findUnique({
      where: {
        id: id,
      },
    });
  }

  async update(id: string, updateChannelInput: UpdateChannelInput) {
    if (!updateChannelInput) {
      throw new Error('Update channel input is required');
    }

    const channel = await this.prisma.channel.findUnique({
      where: {
        id: id,
      },
    });

    if (!channel) {
      throw new Error('Channel not found');
    }

    const { id: _id, ...data } = updateChannelInput;

    return this.prisma.channel.update({
      where: {
        id: id,
      },
      data,
    });
  }

  async remove(id: string) {
    return this.prisma.channel.delete({
      where: {
        id: id,
      },
    });
  }
}
