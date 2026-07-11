import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNumber, IsString } from 'class-validator';

export class ProductInCategoryDto {
  @ApiProperty({ example: 1, description: 'Уникальный идентификатор товара' })
  @IsInt()
  id: number;

  @ApiProperty({ example: 'Кружка', description: 'Название товара' })
  @IsString()
  title: string;

  @ApiProperty({
    example: 'Телефон сяоми крутой хороший',
    description: 'Описание товара',
  })
  @IsString()
  description: string;

  @ApiProperty({ example: 15000, description: 'Цена товара' })
  @IsNumber()
  price: number;

  @ApiProperty({
    example: 'c0b89acf-2428-404d-8b4b-d7319fe3af76.jpg',
    description: 'Имя файла изображения',
  })
  @IsString()
  image: string;

  @ApiProperty({ example: 1, description: 'ID пользователя, создавшего товар' })
  @IsInt()
  user_id: number;

  @ApiProperty({
    example: '2026-03-09T15:40:31.854Z',
    description: 'Дата создания',
  })
  @IsString()
  createdAt: string;

  @ApiProperty({
    example: '2026-03-09T15:40:31.854Z',
    description: 'Дата обновления',
  })
  @IsString()
  updatedAt: string;
}

export default class ProductByCategoryDto {
  @ApiProperty({
    example: 1,
    description: 'Уникальный идентификатор записи связи категории с товаром',
  })
  @IsInt()
  id: number;

  @ApiProperty({ example: 1, description: 'Уникальный идентификатор товара' })
  @IsInt()
  product_id: number;

  @ApiProperty({
    example: 1,
    description: 'Уникальный идентификатор категории',
  })
  @IsInt()
  category_id: number;

  @ApiProperty({ type: ProductInCategoryDto, description: 'Данные товара' })
  product: ProductInCategoryDto;
}
