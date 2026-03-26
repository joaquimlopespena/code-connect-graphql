import { Field, ObjectType } from "@nestjs/graphql";

@ObjectType()
export class UserModel {
    @Field(() => String)
    id: string;

    @Field(() => String)
    name: string;

    @Field(() => String)
    email: string;
    

    @Field(() => String)
    password?: string;

    @Field(() => Date, { nullable: true })
    createdAt: Date;

    @Field(() => Date, { nullable: true })
    updatedAt: Date;
}