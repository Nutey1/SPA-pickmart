import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsString } from 'class-validator';

export default class BlockProductDto {
  @ApiProperty({
    example: '1',
    description: 'Уникальный идентификатор продукта',
  })
  @IsInt()
  readonly product_id: number;
  @ApiProperty({
    example:
      'Оскорбительное название товара. Пункт пользовательского соглашения: 1.1',
    description: 'Причина блокировки',
  })
  @IsString()
  readonly blockReason: string;
}
