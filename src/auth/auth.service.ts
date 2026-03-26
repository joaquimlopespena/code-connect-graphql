import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import * as bcrypt from 'bcrypt';
import { LoginOutput } from 'src/dtos/output/auth.output';
import { LoginInput } from 'src/dtos/input/auth.input';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(private userService: UserService, private jwtService: JwtService) {}

  async signIn(input: LoginInput): Promise<LoginOutput> {
    const user = await this.userService.findOne(input.email);
    if (!user) {
      throw new UnauthorizedException();
    }

    const isPasswordValid = await bcrypt.compare(input.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException();
    }

    const { password, ...result } = user;
    const access_token = await this.jwtService.signAsync({ sub: user.id, email: user.email }, { expiresIn: '1d' });
    const refresh_token = await this.jwtService.signAsync(result, { expiresIn: '7d' });
    return {
      token: access_token,
      refreshToken: refresh_token,
      user: result,
    }
  }
}
