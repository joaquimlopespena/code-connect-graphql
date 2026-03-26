import { Module } from '@nestjs/common';
import { ChannelService } from './channel.service';
import { ChannelResolver } from './channel.resolver';
import { PrismaModule } from 'src/prisma/prisma.module';
import { UserModule } from 'src/user/user.module';

@Module({
  providers: [ChannelResolver, ChannelService],
  imports: [PrismaModule, UserModule],
  exports: [ChannelService],
})
export class ChannelModule {}
