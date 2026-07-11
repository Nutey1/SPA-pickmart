import { ApiProperty } from '@nestjs/swagger';
import { IsInt } from 'class-validator';

export default class CreateOrderDto {
  @ApiProperty({ example: 9, description: 'Уникальный идентификатор товара' })
  @IsInt()
  readonly product_id: number;

  @ApiProperty({ example: 6, description: 'Количество выбранного товара' })
  @IsInt()
  readonly quantity: number;
}
