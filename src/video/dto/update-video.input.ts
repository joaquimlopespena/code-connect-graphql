import { VideoStatus } from 'src/generated/prisma/client';
import { CreateVideoInput } from './create-video.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateVideoInput extends PartialType(CreateVideoInput) {
  @Field(() => String, { nullable: true })
  status?: VideoStatus;

  @Field(() => Date, { nullable: true })
  updatedAt?: Date;
}
