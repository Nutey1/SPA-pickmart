import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsString } from 'class-validator';

export default class BlockUserDto {
  @ApiProperty({
    example: '1',
    description: 'Уникальный идентификатор пользователя',
  })
  @IsInt()
  readonly user_id: number;
  @ApiProperty({
    example:
      'Оскорбительное других пользователей. Пункт пользовательского соглашения: 1.2',
    description: 'Причина блокировки',
  })
  @IsString()
  readonly blockReason: string;
}
