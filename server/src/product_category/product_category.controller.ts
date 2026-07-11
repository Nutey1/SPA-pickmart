import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ProductCategoryService } from './product_category.service';
import AddCategoryDto from './dto/add-category.dto';
import { CategoryService } from '../category/category.service';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import CategoryResponseDto from '../product_category/dto/category.response.dto';
import ProductByCategoryDto from './dto/productByCategory.response.dto';
import AddCategoryResponseDto from './dto/add-category.response.dto';

@Controller('product-category')
@ApiTags('Дейсвтия с категорями')
export class ProductCategoryController {
  constructor(
    private productCategoryService: ProductCategoryService,
    private categoryService: CategoryService,
  ) {}

  @Post()
  @ApiResponse({
    status: 200,
    description: 'Добавить товару категорию',
    type: AddCategoryResponseDto,
  })
  addCategory(@Body() dto: AddCategoryDto) {
    return this.productCategoryService.addCategory(dto);
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Запрос на получение товаров у категории',
    type: ProductByCategoryDto,
  })
  findByCategory(@Param('id') id: number) {
    return this.productCategoryService.findProductsByIdCategory(id);
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'Запрос на получение категорий',
    type: CategoryResponseDto,
  })
  getCategory() {
    return this.categoryService.getAllCategry();
  }
}
