import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreateCommentInput {
  @Field(() => String)
  videoId: string;

  @Field(() => String)
  content: string;
}
