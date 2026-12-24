import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';

import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) { }


  async register(registerData: {
    name: string;
    email: string;
    password: string;
    profile?: {
      phone?: string;
      address?: string;
    };
  }) {
    const existingUser = await this.usersService.findByEmail(
      registerData.email,
    );

    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(
      registerData.password,
      10,
    );

    const user = await this.usersService.create({
      name: registerData.name,
      email: registerData.email,
      password: hashedPassword,

      profile: {
        phone: registerData.profile?.phone,
        address: registerData.profile?.address,
      },
    });

    const { password: _, ...result } = user;

    return result;


  }


  async login(loginData: { email: string; password: string }) {
    const user = await this.usersService.findByEmail(loginData.email);

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(
      loginData.password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const payload = {
      sub: user.id,
      email: user.email,
    };

    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
