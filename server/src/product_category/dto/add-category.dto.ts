import { ApiProperty } from '@nestjs/swagger';
import { IsInt } from 'class-validator';

export default class AddCategoryDto {
  @ApiProperty({ example: 1, description: 'Уникальный идентификатор товара' })
  @IsInt()
  product_id: number;

  @ApiProperty({
    example: [1, 2],
    description:
      'Указанные уникальные идентификаторы категорий для присвоения их товару',
  })
  @IsInt({ each: true })
  categories_ids: number[];
}
