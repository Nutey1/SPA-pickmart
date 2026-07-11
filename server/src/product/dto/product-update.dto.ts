import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsNumber } from 'class-validator';

export default class UpdateProductDto {
  @ApiProperty({
    example: 'Смартфон Xiaomi Redmi Note 14 256 ГБ черный',
    description: 'Название товара',
    required: false,
  })
  @IsOptional()
  @IsString()
  readonly title?: string;

  @ApiProperty({
    example:
      'Xiaomi Redmi Note 14 – это стильный смартфон с большим экраном и высоким разрешением. Устройство оснащено ярким и четким AMOLED дисплеем с диагональю 6.67 дюйма и разрешением 2400x1080 пикселей, который обеспечивает отличное качество изображения и комфортное использование.',
    description: 'Описание товара',
    required: false,
  })
  @IsOptional()
  @IsString()
  readonly description?: string;

  @ApiProperty({
    example: '17 199',
    description: 'Цена товара',
    required: false,
  })
  @IsOptional()
  @IsNumber()
  readonly price?: number;

  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: 'Изображение товара',
    required: false,
  })
  @IsOptional()
  readonly image?: any;
}
