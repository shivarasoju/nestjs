import {
  Controller,
  Get,
  Param,
  Query,
  HttpCode,
  HttpStatus,
  UseGuards,
  Req,
  ParseIntPipe 
} from '@nestjs/common';

import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  // Specific route first
  @Get('me')
  @UseGuards(JwtAuthGuard)
  getProfile(@Req() req: any) {
    return this.usersService.findProfileByEmail(req.user.email);
  }

  // Dynamic route after specific route
  @Get(':id')
  getUser(
    @Param('id', ParseIntPipe) id: number,
    @Query('email') email?: string,
  ) {
    return this.usersService.getUserById(id, email);
  }
}
