import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export default class EmailDto {
  @ApiProperty({
    example: 'fokkys2000@mail.ru',
    description: 'Почта пользователя',
  })
  @IsString()
  readonly email: string;
}
