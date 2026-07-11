import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsInt } from 'class-validator';

export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER',
  SELLER = 'SELLER',
}

export default class UserRoleDto {
  @ApiProperty({
    example: '1',
    description: 'Уникальный идентификатор пользователя',
  })
  @IsInt()
  readonly user_id: number;

  @ApiProperty({ example: 'ADMIN', description: 'Поле названия роли' })
  @IsEnum(UserRole)
  readonly role: 'ADMIN' | 'USER' | 'SELLER';
}
