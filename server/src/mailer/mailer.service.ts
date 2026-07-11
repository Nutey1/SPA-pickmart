import {
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UserService } from '../user/user.service';
import { InjectModel } from '@nestjs/sequelize';
import Mailer from './mailer.model';
import { Resend } from 'resend'

const RESEND_MAIL = process.env.RESEND_MAIL

@Injectable()
export class MailerService {

  constructor(
    @Inject(forwardRef(() => UserService))
    private userService: UserService,
    @InjectModel(Mailer) private mailerRepository: typeof Mailer,
  ) {
  }

  private resend = new Resend(process.env.RESEND_API_KEY);

  async sendCodeMail(email: string) {
    try {
      const { v4: uuidv4 } = await import('uuid');
      const generatedNumber = uuidv4();

      const expiresAt = new Date(Date.now() + 1000 * 60 * 3);

      const user = await this.userService.checkUserByEmail(email);
      if (!user) {
        throw new NotFoundException('Пользователя не существует');
      }

      await this.createAndUpdateMailer(
        user.email,
        expiresAt,
        generatedNumber
      );
      await this.resend.emails.send({
        from: `"Picmart" <${RESEND_MAIL}>`,
        to: `${email}`,
        subject: 'Письмо с подтверждение кода',
        html: `
                <h2>Письмо с подтверждение кода</h2>
                <p>Ваш код: ${process.env.PUBLIC_ADDRESS}accept/${generatedNumber}</p>
                <p>Если действия производили не вы - проигнорируйте сообщение</p>
                `,
      });
      return true;
    } catch (e: unknown) {
      throw new Error(
        `Ошибка в отправке email ${e instanceof Error ? e.message : String(e)}`,
      );
    }
  }

  private async createAndUpdateMailer(
    email: string,
    expiresAt: Date,
    refreshCode: string
  ) {
    try {
      const user = await this.userService.checkUserByEmail(email);
      const mailer = await this.mailerRepository.findOne({
        where: { user_id: user.id }
      });
      if (!mailer) {
        return await this.mailerRepository.create(
          { user_id: user.id, expiresAt, refreshCode }
        );
      }
      await mailer.update(
        {
          expiresAt: expiresAt,
          refreshCode: refreshCode,
        },
      );

      return mailer;
    } catch (e: unknown) {
      throw new Error(
        `Не удалось создать или обновить код восстановления ${e instanceof Error ? e.message : String(e)}`,
      );
    }
  }

  async accessMailer(link: string) {
    try {
      const mailer = await this.mailerRepository.findOne({
        where: { refreshCode: link },
      });
      if (!mailer) {
        throw new NotFoundException('Недействительная ссылка');
      }
      if (new Date(Date.now()) > mailer.expiresAt) {
        throw new Error('Время токена истекло');
      }
      return mailer;
    } catch (e: unknown) {
      throw new Error(
        `Не удалось подтвердить код восстановления ${e instanceof Error ? e.message : String(e)}`,
      );
    }
  }

  async deleteMailer(link: string) {
    try {
      const mailer = await this.mailerRepository.findOne({
        where: { refreshCode: link },
      });

      if (mailer) {
        await mailer.destroy();
      }
    } catch (e: unknown) {
      throw new Error(
        `Не удалось удалить код восстановления ${e instanceof Error ? e.message : String(e)}`,
      );
    }
  }
}
