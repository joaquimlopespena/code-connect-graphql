import { ObjectType, Field, registerEnumType } from '@nestjs/graphql';
import { Channel } from 'src/channel/entities/channel.entity';
import { VideoStatus } from 'src/generated/prisma/enums';

registerEnumType(VideoStatus, {
  name: 'VideoStatus',
});

@ObjectType()
export class Video {
  @Field(() => String)
  id: string;

  @Field(() => String)
  title: string;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => String)
  url: string;

  @Field(() => String)
  channelId: string;

  @Field(() => VideoStatus)
  status: VideoStatus;

  @Field(() => Date, { nullable: true })
  createdAt?: Date;

  @Field(() => Date, { nullable: true })
  updatedAt?: Date;

  @Field(() => Channel)
  channel: Channel;

  @Field(() => String)
  publicVideoUrl: string;
}
