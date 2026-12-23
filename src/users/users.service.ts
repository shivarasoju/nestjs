import { Injectable,NotFoundException  } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DeepPartial } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  findAll() {
    return this.userRepository.find();
  }

  create(userData: DeepPartial<User>) {
  const user = this.userRepository.create(userData);
  return this.userRepository.save(user);
}

  findByEmail(email: string) {
    return this.userRepository.findOne({
      where: { email },
    });
  }
  getUser(userId: any, role: any) {
    if (role === 'admin') {
      return this.userRepository.findOne({
        where: { id: userId },
      });
    } else {
      return this.userRepository.findOne({
        where: { id: userId },
      });
    }
  }

  findProfileByEmail(email: string) {
    return this.userRepository.findOne({
      where: { email },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });
  }
  async getUserById(id: number, email?: string) {
    const user = await this.userRepository.findOne({
      where: {
        id,
        ...(email && { email }),
      },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }
}
