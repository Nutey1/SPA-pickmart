import { Controller, Delete, Get, Param, Post, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import type { IRequestWithUser } from '../types/types';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Get('/')
  getMyToken(@Req() req: IRequestWithUser) {
    const refreshToken = req.cookies?.refresh_token;
    return this.authService.getMyTokens(refreshToken);
  }

  @Post('/')
  logout(@Req() req: IRequestWithUser) {
    const refreshToken = req.cookies?.refresh_token;
    return this.authService.deleteTokenByRefreshToken(refreshToken);
  }

  @Delete('/:id')
  deleteMyTokenById(@Req() req: IRequestWithUser, @Param('id') id: string) {
    const refreshToken = req.cookies?.refresh_token;
    return this.authService.deleteTokenById(id, refreshToken);
  }
}
