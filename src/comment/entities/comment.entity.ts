import { ObjectType, Field, Int } from '@nestjs/graphql';
import { User } from 'src/generated/prisma/client';
import { UserModel } from 'src/user/models/user.model';
import { Video } from 'src/video/entities/video.entity';

@ObjectType()
export class Comment {
  @Field(() => String)
  id: string;

  @Field(() => String)
  content: string;

  @Field(() => String)
  videoId: string;

  @Field(() => String)
  userId: string;

  @Field(() => Date)
  createdAt: Date;

  @Field(() => Date)
  updatedAt: Date;

  @Field(() => Video)
  video: Video;

  @Field(() => UserModel)
  user: UserModel;
}
