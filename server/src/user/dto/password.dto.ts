import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export default class PasswordDto {
  @ApiProperty({ example: 'qwerty123', description: 'Пароль пользователя' })
  @IsString()
  readonly password: string;
}
