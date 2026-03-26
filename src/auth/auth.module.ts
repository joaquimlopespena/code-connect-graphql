import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthResolver } from './auth.resolver';
import { UserModule } from 'src/user/user.module';
import { LoginOutput } from 'src/dtos/output/auth.output';
import { LoginInput } from 'src/dtos/input/auth.input';
import { Mutation } from '@nestjs/graphql';
import { Args } from '@nestjs/graphql';
import { UserService } from 'src/user/user.service';

@Module({
  providers: [AuthService, AuthResolver],
  imports: [UserModule]
})
export class AuthModule {

}
