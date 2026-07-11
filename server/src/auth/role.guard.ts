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
import { Observable } from 'rxjs';
import { ROLES_KEY } from './roles-auth.decorator';
import { IRequestWithUser, JwtPayload } from '../types/types';

@Injectable()
export class RoleGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    private reflector: Reflector,
  ) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    try {
      const requiredRoles = this.reflector.getAllAndOverride<string[]>(
        ROLES_KEY,
        [context.getHandler(), context.getClass()],
      );
      if (!requiredRoles) {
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

      const user = this.jwtService.verify<JwtPayload>(token);
      req.user = user;
      const hasRole = requiredRoles.includes(user.role);
      if (!hasRole) {
        throw new HttpException('Нет доступа', HttpStatus.FORBIDDEN);
      }

      return hasRole;
    } catch (e: unknown) {
      throw new HttpException(
        `Нет доступа ${e instanceof Error && e.message}`,
        HttpStatus.FORBIDDEN,
      );
    }
  }
}
