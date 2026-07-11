import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Observable } from 'rxjs';
import { IJwtPayload, IRequestWithUser } from '../types/types';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const req = context.switchToHttp().getRequest<IRequestWithUser>();
    try {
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

      const user = this.jwtService.verify<IJwtPayload>(token);
      req.user = user;
      return true;
    } catch (e: unknown) {
      throw new UnauthorizedException({
        message: `Пользователь не авторизован ${e instanceof Error && e.message}`,
      });
    }
  }
}
