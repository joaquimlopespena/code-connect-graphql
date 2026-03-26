import { Mutation, Resolver } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { LoginOutput } from 'src/dtos/output/auth.output';
import { LoginInput } from 'src/dtos/input/auth.input';
import { Args } from '@nestjs/graphql';

@Resolver()
export class AuthResolver {

  constructor(private readonly authService: AuthService) {}

  @Mutation(() => LoginOutput)
  async login(
    @Args('input') input: LoginInput
  ): Promise<LoginOutput> {
    return this.authService.signIn(input);
  }
}
