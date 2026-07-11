import { Controller } from '@nestjs/common';
import { CategoryService } from './category.service';
import { ApiTags } from '@nestjs/swagger';

@Controller('category')
@ApiTags('Дейсвтия с категориями')
export class CategoryController {
  constructor(private categoryService: CategoryService) {}

  // Создать категорию
  // @Post()
  // createCategory(@Body() dto: CreateCategoryDto){
  //     return this.categoryService.createCategry(dto)
  // }

  // Получить все категории
}
