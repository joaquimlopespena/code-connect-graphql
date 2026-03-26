import { Injectable } from '@nestjs/common';
import { CreateCommentInput } from './dto/create-comment.input';
import { UpdateCommentInput } from './dto/update-comment.input';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CommentService {
  constructor(private readonly prismaService: PrismaService) {}

  private get prisma() {
    return this.prismaService.prisma;
  }

  async create(createCommentInput: CreateCommentInput, userId: string) {
    return this.prisma.comment.create({
      data: {
        content: createCommentInput.content,
        videoId: createCommentInput.videoId,
        userId: userId,
      },
    });
  }

  async findAll() {
    return this.prisma.comment.findMany();
  }

  async findOne(id: string) {
    return this.prisma.comment.findUnique({
      where: {
        id: id as string,
      },
    });
  }

  async update(id: string, updateCommentInput: UpdateCommentInput) {
    const comment = await this.prisma.comment.findUnique({
      where: {
        id: id as string,
      },
    });

    if (!comment) {
      throw new Error('Comment not found');
    }

    return this.prisma.comment.update({
      where: {
        id: id as string,
      },
      data: {
        content: updateCommentInput.content,
      },
    });
  }

  async remove(id: string) {
    const comment = await this.prisma.comment.findUnique({
      where: {
        id: id as string,
      },
    });

    if (!comment) {
      throw new Error('Comment not found');
    }

    return this.prisma.comment.delete({
      where: {
        id: id,
      },
    });
  }
}
