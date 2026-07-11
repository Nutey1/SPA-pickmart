import { ApiProperty } from '@nestjs/swagger';
import { IsInt } from 'class-validator';

export default class UnblockProductDto {
  @ApiProperty({
    example: '1',
    description: 'Уникальный идентификатор продукта',
  })
  @IsInt()
  readonly product_id: number;
}
