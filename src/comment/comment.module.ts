import { Module } from '@nestjs/common';
import { CommentService } from './comment.service';
import { CommentResolver } from './comment.resolver';
import { PrismaModule } from 'src/prisma/prisma.module';
import { VideoModule } from 'src/video/video.module';
import { UserModule } from 'src/user/user.module';

@Module({
  providers: [CommentResolver, CommentService],
  imports: [PrismaModule, VideoModule, UserModule],
})
export class CommentModule {}
