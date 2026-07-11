import {
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import Auth from './auth.model';
import { JwtService } from '@nestjs/jwt';
import { User } from '../user/user.model';
import { UserService } from '../user/user.service';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(Auth) private authRepository: typeof Auth,
    private jwtService: JwtService,
    @Inject(forwardRef(() => UserService)) private userService: UserService,
  ) {}

  async createOrUpdateRefreshToken(
    user: User,
    ip_address: string,
    browser: string,
  ) {
    const { refreshToken, expiresRefreshTokenAt } =
      this.generateRefreshJwt(user);
    const { accessToken } = this.generateAccessJwt(user);
    const [auth] = await this.authRepository.upsert({
      user_id: user.id,
      refreshToken: refreshToken,
      expiresAt: expiresRefreshTokenAt,
      ip_address: ip_address,
      browser: browser,
    });

    return {
      refreshToken: auth.refreshToken,
      accessToken,
    };
  }

  async updateAccessToken(refreshToken?: string) {
    const auth = await this.authRepository.findOne({ where: { refreshToken } });

    if (!auth) {
      throw new NotFoundException('Токен отсутсвует');
    }

    if (auth.expiresAt < new Date()) {
      await this.authRepository.destroy({ where: { id: auth.id } });
      throw new UnauthorizedException('Токен истёк');
    }

    const user = await this.userService.checkUserById(auth.user_id);

    return this.generateAccessJwt(user);
  }

  async deleteTokenById(token_id: string, refreshToken?: string) {
    const auth = await this.authRepository.findOne({ where: { refreshToken } });

    if (!auth) {
      throw new NotFoundException('Ваш токен недействительный');
    }

    const device = await this.authRepository.findOne({
      where: {
        id: token_id,
        user_id: auth.user_id,
      },
    });

    if (!device) {
      throw new NotFoundException('Возможно уже был удален');
    }

    return await device.destroy();
  }

  async deleteTokenByRefreshToken(refreshToken?: string) {
    const auth = await this.authRepository.findOne({ where: { refreshToken } });

    if (!auth) {
      throw new NotFoundException('Токен отсутсвует');
    }

    return await auth.destroy();
  }

  async getMyTokens(refreshToken?: string) {
    const auth = await this.authRepository.findOne({ where: { refreshToken } });

    if (!auth) {
      throw new NotFoundException('Токен отсутсвует');
    }

    return await this.authRepository.findAll({
      where: { user_id: auth.user_id },
    });
  }

  private generateRefreshJwt(user: User) {
    const payload = { id: user.id, email: user.email, role: user.role };
    const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 30);
    return {
      refreshToken: this.jwtService.sign(payload),
      expiresRefreshTokenAt: expiresAt,
    };
  }

  private generateAccessJwt(user: User) {
    // 1 час
    const payload = { id: user.id, email: user.email, role: user.role };
    return {
      accessToken: this.jwtService.sign(payload),
    };
  }
}
