import { ApiProperty } from '@nestjs/swagger';

export class ProductInCategoryDto {
  @ApiProperty({ example: 1, description: 'Уникальный идентификатор товара' })
  id: number;

  @ApiProperty({ example: 'Кружка', description: 'Название товара' })
  title: string;

  @ApiProperty({ example: 'Хорошая кружка', description: 'Описание товара' })
  description: string;

  @ApiProperty({ example: 15000, description: 'Цена товара' })
  price: number;

  @ApiProperty({
    example: 'c0b89acf-2428-404d-8b4b-d7319fe3af76.jpg',
    description: 'Имя файла изображения',
  })
  image: string;

  @ApiProperty({ example: 1, description: 'ID пользователя, создавшего товар' })
  user_id: number;

  @ApiProperty({
    example: '2026-03-09T15:40:31.854Z',
    description: 'Дата создания',
  })
  createdAt: string;

  @ApiProperty({
    example: '2026-03-09T15:40:31.854Z',
    description: 'Дата обновления',
  })
  updatedAt: string;
}

export class CategoryInCategoryDto {
  @ApiProperty({
    example: 1,
    description: 'Уникальный идентификатор категории',
  })
  id: number;

  @ApiProperty({ example: 'Кухонное', description: 'Название категории' })
  readonly title: string;

  @ApiProperty({
    example: 'В данной категории находяться товары связанные с электрикой.',
    description: 'Описание категории',
  })
  readonly description: string;

  @ApiProperty({
    example: '2026-03-09T15:40:31.854Z',
    description: 'Дата создания',
  })
  createdAt: string;

  @ApiProperty({
    example: '2026-03-09T15:40:31.854Z',
    description: 'Дата обновления',
  })
  updatedAt: string;
}

export default class AddCategoryResponseDto {
  @ApiProperty({
    example: 1,
    description: 'Уникальный идентификатор записи связи категории с товаром',
  })
  id: number;

  @ApiProperty({ example: 1, description: 'Уникальный идентификатор товара' })
  product_id: number;

  @ApiProperty({
    example: 1,
    description: 'Уникальный идентификатор категории',
  })
  category_id: number;

  @ApiProperty({ type: CategoryInCategoryDto, description: 'Данные категории' })
  category: CategoryInCategoryDto;

  @ApiProperty({ type: ProductInCategoryDto, description: 'Данные товара' })
  product: ProductInCategoryDto;
}
