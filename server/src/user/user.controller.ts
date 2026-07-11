import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import CreateUserDto from './dto/user-create.dto';
import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger';
import { UserService } from './user.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import EmailDto from './dto/email.dto';
import PasswordDto from './dto/password.dto';
import TokenResponseDto from './dto/token.resopnse.dto';
import type { Request, Response } from 'express';
import { GetClientBrowser, GetClientIp } from 'nest-request-ip';
import { SkipThrottle, Throttle, ThrottlerGuard } from '@nestjs/throttler';
import type { IRequestWithUser } from '../types/types';

@ApiTags('Дейсвтия пользователя')
@UseGuards(ThrottlerGuard)
@Controller('user')
export class UserController {
  constructor(private usersService: UserService) {}

  // Авторизация
  @Throttle({ default: { limit: 3, ttl: 60000 } })
  @Post('/login')
  @ApiResponse({
    status: 200,
    description: 'Успешная авторизация',
    type: TokenResponseDto,
  })
  async login(
    @Body() dto: CreateUserDto,
    @Res({ passthrough: true }) res: Response,
    @GetClientIp() ip: string,
    @GetClientBrowser() browser: string,
  ) {
    const data = await this.usersService.login(dto, ip, browser);
    res.cookie('refresh_token', data.refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      maxAge: 1000 * 60 * 60 * 24 * 30,
      path: '/',
    });
    return {
      accessToken: data.accessToken,
    };
  }

  // Запрос на почту подтверждения регистрации
  @Post('/register')
  @ApiResponse({
    status: 201,
    description: 'Запрос на регистрацию',
    type: TokenResponseDto,
  })
  register(@Body() dto: CreateUserDto) {
    return this.usersService.register(dto);
  }

  @SkipThrottle()
  @Post('/refresh-token')
  getAccessTokenByRefreshToken(@Req() req: IRequestWithUser) {
    const refreshToken = req.cookies?.refresh_token;
    return this.usersService.getAccessTokenByRefreshToken(refreshToken);
  }

  @SkipThrottle()
  @Get('/check')
  async checkRefresh(@Req() req: IRequestWithUser) {
    const refreshToken = req.cookies?.refresh_token;
    return this.usersService.checkRefresh(refreshToken);
  }

  @Get('/logout')
  async logout(
    @Req() req: IRequestWithUser,
    @Res({ passthrough: true }) res: Response
  ) {
    const refreshToken = req.cookies?.refresh_token;
    res.clearCookie('refresh_token', {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      path: '/',
    });
    return await this.usersService.logout(refreshToken);
  }

  // Запрос на получение ссылка для обновления пароля
  @Post('/password-update')
  @ApiResponse({
    status: 201,
    description: 'Запрос на создание ссылки пароля',
    type: EmailDto,
  })
  reqUpdatePassword(@Body() dto: EmailDto) {
    return this.usersService.reqUpdatePassword(dto);
  }

  // Запрос на обновление пароля по ссылке пришедшей на почту
  @Post('/password-update/:link')
  @ApiResponse({
    status: 200,
    description: 'Запрос на обновление пароля',
    type: TokenResponseDto,
  })
  async accessUpdatePassword(
    @Param('link') link: string,
    @Body() dto: PasswordDto,
    @Res({ passthrough: true }) res: Response,
    @GetClientIp() ip: string,
    @GetClientBrowser() browser: string,
  ) {
    const data = await this.usersService.accessUpdatePassword(
      link,
      dto,
      ip,
      browser,
    );
    res.cookie('refresh_token', data.refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      maxAge: 1000 * 60 * 60 * 24 * 30,
      path: '/',
    });
    return {
      accessToken: data.accessToken,
    };
  }

  // Изменить роль пользователя
  @Post('/set-seller')
  @ApiBearerAuth('JWT-auth')
  @ApiResponse({ status: 200, description: 'Запрос на смену роли' })
  @UseGuards(JwtAuthGuard)
  updateRole(@Req() req: IRequestWithUser) {
    return this.usersService.setUserSeller(req.user.email);
  }

  @Post('/register/:link')
  @ApiResponse({
    status: 201,
    description: 'Запрос на регистрацию',
    type: TokenResponseDto,
  })
  async registerAccept(
    @Param('link') link: string,
    @Res({ passthrough: true }) res: Response,
    @GetClientIp() ip: string,
    @GetClientBrowser() browser: string,
  ) {
    const data = await this.usersService.registerAccept(link, ip, browser);
    res.cookie('refresh_token', data.refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      maxAge: 1000 * 60 * 60 * 24 * 30,
      path: '/',
    });
    return {
      accessToken: data.accessToken,
    };
  }
}
