import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UserService } from './user.service';
import { UserModel } from './models/user.model';
import { CreateUserInput } from 'src/dtos/input/create-user.input';

@Resolver()
export class UserResolver {
    constructor(private readonly userService: UserService) {}

    @Query(() => [UserModel])
    async users(): Promise<UserModel[]> {
        return this.userService.users();
    }

    @Mutation(() => UserModel)
    async createUser(
        @Args('input') input: CreateUserInput
    ): Promise<UserModel> {
        return this.userService.createUser(input);
    }
    
}
