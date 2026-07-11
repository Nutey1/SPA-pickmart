import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import CreateCategoryDto from './dto/category-create.dto';
import { Category } from './category.model';
import { Sequelize } from 'sequelize-typescript';
import { InjectModel } from '@nestjs/sequelize';
import { Transaction } from 'sequelize';
import * as Sentry from '@sentry/node';

@Injectable()
export class CategoryService {
  constructor(
    @InjectModel(Category) private categoryRepository: typeof Category,
    private sequelize: Sequelize,
  ) {}

  async createCategry(dto: CreateCategoryDto) {
    const transaction: Transaction = await this.sequelize.transaction();
    try {
      const canidateCategory = await this.categoryRepository.findOne({
        where: { title: dto.title },
      });
      if (canidateCategory) {
        throw new ConflictException('Такая категория уже существует');
      }
      const category = await this.categoryRepository.create(
        { ...dto },
        { transaction },
      );

      await transaction.commit();

      return category;
    } catch (e: unknown) {
      Sentry.captureException(e);
      await transaction.rollback();
      throw new ConflictException('Ошибка в создании категории');
    }
  }

  async getAllCategry() {
    try {
      const category = await this.categoryRepository.findAll();

      return category;
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw new ConflictException('Ошибка в поиске категории');
    }
  }

  async findOneCategoryByTitle(title: string) {
    const category = await this.categoryRepository.findOne({
      where: { title },
    });
    return category;
  }

  async checkCategory(category_id: number) {
    const category = await this.categoryRepository.findOne({
      where: { id: category_id },
    });
    if (!category) {
      throw new NotFoundException('Данной категории не существует');
    }
    return category;
  }
}
