import {
  CanActivate,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { STATUS_KEY } from './status.decorator';
import { InjectModel } from '@nestjs/sequelize';
import { User } from '../user/user.model';
import { IJwtPayload, IRequestWithUser } from '../types/types';

@Injectable()
export class StatusGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    private reflector: Reflector,
    @InjectModel(User) private userModel: typeof User,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    try {
      const requiredStatus = this.reflector.getAllAndOverride<string[]>(
        STATUS_KEY,
        [context.getHandler(), context.getClass()],
      );

      if (!requiredStatus || requiredStatus.length === 0) {
        return true;
      }

      const req = context.switchToHttp().getRequest<IRequestWithUser>();
      const header = req.headers.authorization;

      if (!header) {
        throw new UnauthorizedException({
          message: 'Пользователь не авторизован',
        });
      }

      const bearer = header.split(' ')[0];
      const token = header.split(' ')[1];

      if (bearer !== 'Bearer' || !token) {
        throw new UnauthorizedException({
          message: 'Пользователь не авторизован',
        });
      }

      const candidate = this.jwtService.verify<IJwtPayload>(token);

      const user = await this.userModel.findByPk(candidate.id);

      if (!user) {
        throw new UnauthorizedException('Пользователя не существует');
      }

      req.user = user;

      const reqStatus = requiredStatus.includes(user.status);

      if (!reqStatus) {
        if (user.status === 'blocked') {
          throw new HttpException(
            { message: 'Аккаунт заблокирован' },
            HttpStatus.FORBIDDEN,
          );
        }
        if (user.status === 'frozen') {
          throw new HttpException(
            { message: 'Аккаунт заморожен' },
            HttpStatus.FORBIDDEN,
          );
        }
        if (user.status === 'waitaccept') {
          throw new HttpException(
            { message: 'Аккаунт не подтверждён' },
            HttpStatus.FORBIDDEN,
          );
        }
        throw new HttpException(
          { message: 'Неизвестный статус аккаунта' },
          HttpStatus.FORBIDDEN,
        );
      }
      return true;
    } catch (e: unknown) {
      throw new HttpException(
        `Нет доступа ${e instanceof Error && e.message}`,
        HttpStatus.FORBIDDEN,
      );
    }
  }
}
