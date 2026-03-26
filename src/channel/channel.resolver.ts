import { Resolver, Query, Mutation, Args, ID, Root, Context } from '@nestjs/graphql';
import { ChannelService } from './channel.service';
import { Channel } from './entities/channel.entity';
import { CreateChannelInput } from './dto/create-channel.input';
import { UpdateChannelInput } from './dto/update-channel.input';
import { UserModel } from 'src/user/models/user.model';
import { ResolveField } from '@nestjs/graphql';
import { UserService } from 'src/user/user.service';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/auth/auth.guard';
import type { JwtPayload } from 'src/auth/types';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';

@Resolver(() => Channel)
export class ChannelResolver {
  constructor(private readonly channelService: ChannelService, private readonly userService: UserService) {}

  @UseGuards(AuthGuard)
  @Mutation(() => Channel)
  createChannel(
    @Args('createChannelInput') createChannelInput: CreateChannelInput,
    @CurrentUser() user: JwtPayload
  ) {
    console.log(user);
    return this.channelService.create({ ...createChannelInput, userId: user.sub as string });
  }

  @Query(() => [Channel], { name: 'channels' })
  findAll() {
    return this.channelService.findAll();
  }

  @Query(() => Channel, { name: 'channel' })
  findOne(@Args('id', { type: () => ID }) id: string) {
    return this.channelService.findOne(id);
  }

  @Mutation(() => Channel)
  updateChannel(@Args('updateChannelInput') updateChannelInput: UpdateChannelInput) {
    return this.channelService.update(updateChannelInput.id, updateChannelInput);
  }

  @Mutation(() => Channel)
  removeChannel(@Args('id', { type: () => ID }) id: string) {
    return this.channelService.remove(id);
  }

  @ResolveField(() => UserModel)
  async user(@Root() channel: Channel): Promise<UserModel> {
    console.log(channel);
    const user = await this.userService.findById(channel.userId as string);
    if (!user) throw new Error('User not found');
    return user as UserModel;
  }
}
