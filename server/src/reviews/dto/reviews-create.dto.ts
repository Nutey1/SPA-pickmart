import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export default class ReviewCreateDto {
  @ApiProperty({ example: 'Всё понравилось', description: 'Суть отзыва' })
  @IsString()
  readonly review: string;

  @ApiProperty({ example: '5', description: 'Рейтинг товара' })
  @IsNumber()
  readonly rate: number;
}
