import { Resolver, Query, Mutation, Args, Int, ResolveField, Root, Parent } from '@nestjs/graphql';
import { VideoService } from './video.service';
import { Video } from './entities/video.entity';
import { CreateVideoInput } from './dto/create-video.input';
import { UpdateVideoInput } from './dto/update-video.input';
import { AuthGuard } from 'src/auth/auth.guard';
import { UseGuards } from '@nestjs/common';
import { ChannelService } from 'src/channel/channel.service';
import { Channel } from 'src/channel/entities/channel.entity';
import { SupabaseService } from 'src/supabase/supabase.service';

@Resolver(() => Video)
export class VideoResolver {
  constructor(
    private readonly videoService: VideoService, 
    private readonly channelService: ChannelService,
    private readonly supabaseService: SupabaseService
  ) {}

  @Mutation(() => Video)
  @UseGuards(AuthGuard)
  createVideo(@Args('createVideoInput') createVideoInput: CreateVideoInput) {
    return this.videoService.create(createVideoInput);
  }

  @Query(() => [Video], { name: 'videos' })
  findAll() {
    return this.videoService.findAll();
  }

  @Query(() => Video, { name: 'video' })
  findOne(@Args('id', { type: () => String }) id: string) {
    return this.videoService.findOne(id);
  }

  @Mutation(() => Video)
  @UseGuards(AuthGuard)
  updateVideo(
    @Args('id', { type: () => String }) id: string,
    @Args('updateVideoInput') updateVideoInput: UpdateVideoInput) {
    return this.videoService.update(id, updateVideoInput);
  }

  @Mutation(() => Video)
  removeVideo(@Args('id', { type: () => String }) id: string) {
    return this.videoService.remove(id);
  }

  @ResolveField(() => Channel)
  async channel(@Root() video: Video): Promise<Channel> {
    console.log(video);
    const channel = await this.channelService.findOne(video.channelId as string);
    if (!channel) throw new Error('Channel not found');
    return channel as Channel;
  } 

  @ResolveField(() => String)
  publicVideoUrl(@Parent() video: Video): string {

    const publicUrl = this.supabaseService.getPublicUrl(video.url);
    return publicUrl;
  }
}
  