import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsString } from 'class-validator';

export default class CategoryResponseDto {
  @ApiProperty({
    example: 1,
    description: 'Уникальный идентификатор категории',
  })
  @IsInt()
  id: number;

  @ApiProperty({ example: 'Кухонное', description: 'Название категории' })
  @IsString()
  readonly title: string;

  @ApiProperty({
    example: 'В данной категории находяться товары связанные с электрикой.',
    description: 'Описание категории',
  })
  @IsString()
  readonly description: string;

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
