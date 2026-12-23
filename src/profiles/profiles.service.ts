
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Profile } from './entities/profile.entity';

@Injectable()
export class ProfilesService {
  constructor(
    @InjectRepository(Profile)
    private profileRepository: Repository<Profile>,
  ) {}


async createProfile(userId: number, phone: string, address: string) {
  const profile = this.profileRepository.create({
    phone,
    address,
    user: { id: userId },
  });

  return await this.profileRepository.save(profile);
}

}
