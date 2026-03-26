import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class Channel {
  @Field(() => String)
  id?: string;

  @Field(() => String)
  name: string;

  @Field(() => String, { nullable: true })
  description: string;

  @Field(() => String)
  userId?: string;
}
