import { Injectable } from '@nestjs/common';
import { CreateVideoInput } from './dto/create-video.input';
import { UpdateVideoInput } from './dto/update-video.input';
import { PrismaService } from 'src/prisma/prisma.service';
import { SupabaseService } from 'src/supabase/supabase.service';
import { randomUUID } from 'node:crypto';
import { VideoStatus } from 'src/generated/prisma/client';

@Injectable()
export class VideoService {
  constructor(private readonly prismaService: PrismaService, private readonly supabaseService: SupabaseService) {}

  private get prisma() {
    return this.prismaService.prisma;
  }

  async create(createVideoInput: CreateVideoInput) {
    const slug = `${createVideoInput.channelId}/${randomUUID()}.mp4`;
    const url = await this.supabaseService.createSignedUploadUrl(slug);


    const video = await this.prisma.video.create({
      data: {
        title: createVideoInput.title,
        description: createVideoInput.description,
        url: slug,
        channelId: createVideoInput.channelId,
      },
    });

    return {
      ...video,
      url: url,
    };
  }

  async findAll() {
    return this.prisma.video.findMany();
  }

  async findOne(id: string) {
    return this.prisma.video.findUnique({
      where: {
        id: id,
      },
    });
  }

  async update(id: string, updateVideoInput: UpdateVideoInput) {

    if (updateVideoInput.status === VideoStatus.READY) {
      const video = await this.prisma.video.findUnique({
        where: {
          id: id,
        },
      });

      if (!video) {
        throw new Error('Video not found');
      }
    }

    const video = await this.prisma.video.findUnique({
      where: {
        id: id,
      },
    });

    if (!video) {
      throw new Error('Video not found');
    }

    if (video.status === VideoStatus.READY) {
      throw new Error('Video is already ready');
    }

    if (video.status === VideoStatus.PENDING) {
      throw new Error('Video is pending');
    }

    return this.prisma.video.update({
      where: {
        id: id,
      },
      data: {
        status: updateVideoInput.status,
      },
    });
  }

  async remove(id: string) {
    return this.prisma.video.delete({
      where: {
        id: id,
      },
    });
  }
}
