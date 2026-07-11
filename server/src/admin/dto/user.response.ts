import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsString } from 'class-validator';

export default class UserResponse {
  @ApiProperty({
    example: '1',
    description: 'Уникальный идентификатор пользователя',
  })
  @IsInt()
  readonly id: number;

  @ApiProperty({
    example: 'fokkys2000@mail.ru',
    description: 'Почта пользователя',
  })
  @IsString()
  readonly email: string;

  @ApiProperty({ example: 'ADMIN', description: 'Поле названия роли' })
  readonly role: 'ADMIN' | 'USER' | 'SELLER';

  @ApiProperty({
    example: '2026-03-09T15:40:31.854Z',
    description: 'Дата создания',
  })
  @IsString()
  readonly createdAt: string;

  @ApiProperty({ example: '', description: 'Причина блокировки' })
  @IsString()
  readonly blockReason: string;

  @ApiProperty({ example: 'active', description: 'Статус пользователя' })
  @IsString()
  readonly status: string;
}
