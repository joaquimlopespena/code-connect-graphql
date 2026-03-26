import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent, Subscription } from '@nestjs/graphql';
import { Inject, UseGuards } from '@nestjs/common';
import { CommentService } from './comment.service';
import { Comment } from './entities/comment.entity';
import { CreateCommentInput } from './dto/create-comment.input';
import { UpdateCommentInput } from './dto/update-comment.input';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';
import type { JwtPayload } from 'src/auth/types';
import { Video } from 'src/video/entities/video.entity';
import { UserModel } from 'src/user/models/user.model';
import { VideoService } from 'src/video/video.service';
import { UserService } from 'src/user/user.service';
import { AuthGuard } from 'src/auth/auth.guard';
import { PubSub } from 'graphql-subscriptions';
import { PUB_SUB } from 'src/pub-sub/pub-sub.module';

@Resolver(() => Comment)
export class CommentResolver {
  constructor(
    private readonly commentService: CommentService,
    private readonly videoService: VideoService,
    private readonly userService: UserService,
    @Inject(PUB_SUB) private readonly pubSub: PubSub
  ) {}

  @Mutation(() => Comment)
  @UseGuards(AuthGuard)
  async createComment(
    @Args('createCommentInput') createCommentInput: CreateCommentInput, 
    @CurrentUser() user: JwtPayload
  ) {
    const comment = await this.commentService.create(createCommentInput, user.sub as string) as unknown as Comment;
    await this.pubSub.publish(`commentCreated:${comment.videoId}`, { commentCreated: comment });
    return comment;
  }

  @Query(() => [Comment], { name: 'comment' })
  findAll() {
    return this.commentService.findAll();
  }

  @Query(() => Comment, { name: 'comment' })
  findOne(@Args('id', { type: () => String }) id: string) {
    return this.commentService.findOne(id);
  }

  @Mutation(() => Comment)
  updateComment(@Args('updateCommentInput') updateCommentInput: UpdateCommentInput) {
    return this.commentService.update(updateCommentInput.id, updateCommentInput);
  }

  @Mutation(() => Comment)
  removeComment(@Args('id', { type: () => String }) id: string) {
    return this.commentService.remove(id);
  }

  @ResolveField(() => Video)
  async video(@Parent() comment: Comment) {
    const video = await this.videoService.findOne(comment.videoId);
    if (!video) throw new Error('Video not found');
    return video as Video;
  }

  @ResolveField(() => UserModel)
  async user(@Parent() comment: Comment) {
    const user = await this.userService.findById(comment.userId);
    if (!user) throw new Error('User not found');
    return user as UserModel;
  } 

  @Subscription(() => Comment, {
    filter: ({ commentCreated }, { videoId }: { videoId: string }) => commentCreated.videoId === videoId,
  })
  commentCreated(@Args('videoId', { type: () => String }) videoId: string): AsyncIterableIterator<Comment> {
    return this.pubSub.asyncIterableIterator<Comment>(`commentCreated:${videoId}`);
  }
}
