import { Field, ObjectType } from "@nestjs/graphql";
import { UserModel } from "src/user/models/user.model";

@ObjectType()
export class LoginOutput {
    @Field(() => String)
    token!: string;

    @Field(() => String)
    refreshToken!: string;

    @Field(() => UserModel)
    user!: UserModel;
}   