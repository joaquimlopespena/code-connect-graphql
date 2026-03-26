import { Module } from '@nestjs/common';
import { VideoService } from './video.service';
import { VideoResolver } from './video.resolver';
import { PrismaModule } from 'src/prisma/prisma.module';
import { SupabaseModule } from 'src/supabase/supabase.module';
import { ChannelModule } from 'src/channel/channel.module';

@Module({
  providers: [VideoResolver, VideoService],
  imports: [PrismaModule, SupabaseModule, ChannelModule],
  exports: [VideoService],
})
export class VideoModule {}
