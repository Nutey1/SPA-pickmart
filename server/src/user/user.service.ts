import {
  ConflictException,
  ForbiddenException,
  forwardRef,
  HttpException,
  HttpStatus,
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './user.model';
import CreateUserDto from './dto/user-create.dto';
import * as bcrypt from 'bcryptjs';
import { Op } from 'sequelize';
import { AuthService } from '../auth/auth.service';
import { MailerService } from '../mailer/mailer.service';
import EmailDto from './dto/email.dto';
import PasswordDto from './dto/password.dto';
import BlockUserDto from '../admin/dto/block-user.dto';
import UnblockDtoUser from '../admin/dto/unblock-user.dto';
import UserRoleDto from '../admin/dto/user-role.dto';
import * as Sentry from '@sentry/node';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User) private userRepository: typeof User,
    private authService: AuthService,
    @Inject(forwardRef(() => MailerService))
    private mailerService: MailerService,
  ) {}

  async register(dto: CreateUserDto) {
    try {
      const candiate = await this.userRepository.findOne({
        where: { email: dto.email },
      });

      if (candiate) {
        throw new ConflictException('Данный email уже существует');
      }

      const hashPassword = await bcrypt.hash(dto.password, 10);
      const user = await this.userRepository.create({
        ...dto,
        password: hashPassword,
      });

      await this.mailerService.sendCodeMail(user.email);

      return { message: 'На почту пришло письмо с кодом проверьте его' };
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e
    }
  }

  async registerAccept(link: string, ip_address: string, browser: string) {
    try {
      const mailer = await this.mailerService.accessMailer(link);
      const user = await this.userRepository.findByPk(mailer.user_id);
      if (!user) {
        throw new NotFoundException('Пользователь не найден');
      }

      user.status = 'active';
      await user.save();
      await this.mailerService.deleteMailer(link);

      const auth = await this.authService.createOrUpdateRefreshToken(
        user,
        ip_address,
        browser,
      );

      return {
        refreshToken: auth.refreshToken,
        accessToken: auth.accessToken,
      };
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async login(dto: CreateUserDto, ip: string, browser: string) {
    try {
      const user = await this.checkUserByEmail(dto.email);
      if (!user) {
        throw new NotFoundException('Неверный email');
      }

      if(user.status !== 'active') {
        throw new ForbiddenException('Аккаунт не подтверждён, либо заблокирован') 
      }

      const decodePassword = await bcrypt.compare(dto.password, user.password);
      if (!decodePassword) {
        throw new UnauthorizedException('Неверный password');
      }

      const auth = await this.authService.createOrUpdateRefreshToken(
        user,
        ip,
        browser,
      );

      return {
        refreshToken: auth.refreshToken,
        accessToken: auth.accessToken,
      };
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e
    }
  }

  async checkRefresh(refreshToken?: string) {
    try {
      if (!refreshToken) {
        throw new ConflictException('Отсутвует токен авторизации');
      }
      return await this.authService.updateAccessToken(refreshToken);
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async checkUserByEmail(email: string) {
    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) {
      throw new NotFoundException(
        'Такого пользователя не найдено, возможно он удалён',
      );
    }
    return user;
  }

  async checkUserById(user_id: number) {
    const user = await this.userRepository.findByPk(user_id);
    if (!user) {
      throw new NotFoundException(
        'Такого пользователя не найдено, возможно он удалён',
      );
    }
    return user;
  }

  async reqUpdatePassword(dto: EmailDto) {
    try {
      const user = await this.checkUserByEmail(dto.email);
      if (!user) {
        throw new NotFoundException('Пользователь не найден');
      }
      await this.mailerService.sendCodeMail(dto.email);
      return dto;
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async logout(refreshToken?: string) {
    try {
      return await this.authService.deleteTokenByRefreshToken(refreshToken);
    } catch (e: unknown) {
      Sentry.captureException(e);
    }
  }

  async accessUpdatePassword(
    link: string,
    dto: PasswordDto,
    ip_address: string,
    browser: string,
  ) {
    const mailer = await this.mailerService.accessMailer(link);
    const user = await this.userRepository.findByPk(mailer.user_id);

    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    const hashPassword = await bcrypt.hash(dto.password, 10);

    user.password = hashPassword;
    await user.save();

    const auth = await this.authService.createOrUpdateRefreshToken(
      user,
      ip_address,
      browser,
    );

    return {
      refreshToken: auth.refreshToken,
      accessToken: auth.accessToken,
    };
  }

  async getAllUsers(email?: string) {
    try {
      const query = email ? { email: { [Op.like]: `%${email}%` } } : {};

      return await this.userRepository.findAll({
        where: query,
        attributes: { exclude: ['password'] },
      });
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async getUser(user_id: number) {
    try {
      const user = await this.userRepository.findByPk(user_id, {
        attributes: { exclude: ['password'] },
      });
      if (!user) {
        throw new NotFoundException('Данного пользователя не существует');
      }
      return user;
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async blockUser(dto: BlockUserDto) {
    try {
      const user = await this.userRepository.findByPk(dto.user_id);
      if (!user) {
        throw new NotFoundException('Данного пользователя не существует');
      }
      user.status = 'blocked';
      user.blockReason = dto.blockReason;
      return await user.save();
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async unblockUser(dto: UnblockDtoUser) {
    try {
      const user = await this.userRepository.findByPk(dto.user_id);
      if (!user) {
        throw new NotFoundException('Данного пользователя не существует');
      }
      user.status = 'active';
      user.blockReason = '';
      return await user.save();
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async setUserRoleByAdmin(dto: UserRoleDto) {
    try {
      const user = await this.userRepository.findByPk(dto.user_id);
      if (!user) {
        throw new NotFoundException('Данного пользователя не существует');
      }
      user.role = dto.role;
      await user.save();
      return { message: 'OK' };
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async setUserSeller(email: string) {
    try {
      const user = await this.userRepository.findOne({ where: { email } });
      if (!user) {
        throw new NotFoundException('Данного пользователя не существует');
      }
      user.role = 'SELLER';
      await user.save();
      return { message: 'OK' };
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async getAccessTokenByRefreshToken(refreshToken?: string) {
    try {
      return this.authService.updateAccessToken(refreshToken);
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }
}
