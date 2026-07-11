import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, Length } from 'class-validator';

export default class CreateUserDto {
  @ApiProperty({
    example: 'fokkys2000@mail.ru',
    description: 'Почтовый адресс пользователя',
  })
  @IsString({ message: 'Должно быть строкой' })
  @IsEmail({}, { message: 'Некоретный email' })
  readonly email: string;

  @ApiProperty({ example: 'qwerty123', description: 'Пароль пользователя' })
  @IsString({ message: 'Должно быть строкой' })
  @Length(4, 16, { message: 'Не меньше 4 и не больше 16 символов' })
  readonly password: string;
}
