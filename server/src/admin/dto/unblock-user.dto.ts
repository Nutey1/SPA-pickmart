import { ApiProperty } from '@nestjs/swagger';
import { IsInt } from 'class-validator';

export default class UnblockUserDto {
  @ApiProperty({
    example: '1',
    description: 'Уникальный идентификатор пользователя',
  })
  @IsInt()
  readonly user_id: number;
}
