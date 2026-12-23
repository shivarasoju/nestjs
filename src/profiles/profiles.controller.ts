
import { Controller, Post, Body } from '@nestjs/common';
import { ProfilesService } from './profiles.service';

@Controller('profiles')
export class ProfilesController {
  constructor(private profilesService: ProfilesService) {}

  @Post()
  createProfile(
    @Body('userId') userId: number,
    @Body('phone') phone: string,
    @Body('address') address: string,
  ) {
    return this.profilesService.createProfile(
      userId,
      phone,
      address,
    );
  }
}
