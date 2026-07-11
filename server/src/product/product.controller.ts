import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import CreateProductDto from './dto/product-create.dto';
import { ProductService } from './product.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles-auth.decorator';
import { RoleGuard } from '../auth/role.guard';
import UpdateProductDto from './dto/product-update.dto';
import { ThrottlerGuard } from '@nestjs/throttler';
import type { IRequestWithUser } from '../types/types';

@ApiTags('Дейсвтия с товарами')
// @UseInterceptors(CacheInterceptor)
@Controller('product')
@UseGuards(ThrottlerGuard)
export class ProductController {
  constructor(private productService: ProductService) {}

  @Get()
  @ApiResponse({
    status: 200,
    description: 'Запрос на получение всех продуктов',
    type: CreateProductDto,
  })
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    description: 'Номер страницы',
  })
  @ApiQuery({
    name: 'sort',
    required: false,
    type: String,
    description: 'Тип сортировки',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Количество элементов на странице',
  })
  @ApiQuery({
    name: 'min',
    required: false,
    type: Number,
    description: 'Минимальная цена',
  })
  @ApiQuery({
    name: 'max',
    required: false,
    type: Number,
    description: 'Максимальная цена',
  })
  @ApiQuery({
    name: 'search',
    required: false,
    type: String,
    description: 'Поисковый запрос',
  })
  getAllProduct(
    @Query('page') page?: number,
    @Query('sort') sort?: string,
    @Query('limit') limit?: number,
    @Query('min') min?: number,
    @Query('max') max?: number,
    @Query('search') search?: string,
  ) {
    return this.productService.getAllProducts({
      page,
      limit,
      min,
      max,
      sort,
      search,
    });
  }

  // Создать продукт
  @Post()
  @ApiBearerAuth('JWT-auth')
  @ApiResponse({
    status: 200,
    description: 'Запрос на создание продукта',
    type: CreateProductDto,
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: {
          type: 'string',
          example: 'Смартфон Xiaomi Redmi Note 14 256 ГБ черный',
        },
        description: {
          type: 'string',
          example: 'Xiaomi Redmi Note 14 – это стильный смартфон...',
        },
        price: { type: 'number', example: 17199 },
        image: {
          type: 'string',
          format: 'binary',
          description: 'Изображение товара',
        },
      },
      required: ['title', 'description', 'price', 'image'],
    },
  })
  @Roles('SELLER', 'ADMIN')
  @UseGuards(JwtAuthGuard)
  @UseGuards(RoleGuard)
  @UseInterceptors(FileInterceptor('image'))
  createProduct(
    @Req() req: IRequestWithUser,
    @Body() dto: CreateProductDto,
    @UploadedFile() image: Express.Multer.File,
  ) {
    const transformedDto = {
      ...dto,
      price: Number(dto.price),
    };
    return this.productService.createProduct(req.user, transformedDto, image);
  }

  @Get('/:id')
  getOneProduct(@Param('id') id: number) {
    return this.productService.getProductById(id);
  }

  @Put('/:id')
  @ApiBearerAuth('JWT-auth')
  @Roles('SELLER', 'ADMIN')
  @UseGuards(RoleGuard)
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('image'))
  updateProduct(
    @Req() req: IRequestWithUser,
    @Param('id') id: number,
    @Body() dto: UpdateProductDto,
    @UploadedFile() image: Express.Multer.File,
  ) {
    return this.productService.updateProduct(req.user, id, dto, image);
  }

  @Delete('/:id')
  @ApiBearerAuth('JWT-auth')
  @Roles('SELLER', 'ADMIN')
  @UseGuards(RoleGuard)
  @UseGuards(JwtAuthGuard)
  frezeProduct(@Req() req: IRequestWithUser, @Param('id') id: number) {
    return this.productService.frezeProduct(req.user, id);
  }
}
