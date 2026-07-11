import {
  ConflictException,
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Product_category } from './product_category.model';
import { Product } from '../product/product.model';
import { InjectModel } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize-typescript';
import { Transaction } from 'sequelize';
import { ProductService } from '../product/product.service';
import { CategoryService } from '../category/category.service';
import { Category } from '../category/category.model';
import AddCategoryDto from './dto/add-category.dto';
import * as Sentry from '@sentry/node';

@Injectable()
export class ProductCategoryService {
  constructor(
    @InjectModel(Product_category)
    private productCategoryRepository: typeof Product_category,
    private sequelize: Sequelize,
    private categoryService: CategoryService,

    @Inject(forwardRef(() => ProductService))
    private productService: ProductService,
  ) {}

  async findProductsByIdCategory(category_id: number) {
    return await this.productCategoryRepository.findAll({
      where: { category_id },
      include: [{ model: Product, required: true }],
      raw: true,
      nest: true,
    });
  }

  async addCategory(dto: AddCategoryDto) {
    const transaction: Transaction = await this.sequelize.transaction();
    try {
      const product = await this.productService.checkProduct(dto.product_id);
      if (!product) {
        throw new NotFoundException('Данного продукта не существует');
      }

      for (const c_id of dto.categories_ids) {
        const category = await this.categoryService.checkCategory(c_id);
        if (!category) {
          throw new NotFoundException(`Категории не существует - №${c_id}`);
        }
      }

      const existingCategories = await this.productCategoryRepository.findAll({
        where: {
          product_id: dto.product_id,
          category_id: dto.categories_ids,
        },
        transaction,
      });

      const existingCategoryIds = existingCategories.map(
        (ec) => ec.category_id,
      );
      const newCategoriesIds = dto.categories_ids.filter(
        (id) => !existingCategoryIds.includes(id),
      );

      if (newCategoriesIds.length === 0) {
        await transaction.rollback();
        throw new ConflictException(
          'Все указанные категории уже добавлены к продукту',
        );
      }

      const productCategoriesData = newCategoriesIds.map((category_id) => ({
        product_id: dto.product_id,
        category_id,
      }));

      await this.productCategoryRepository.bulkCreate(productCategoriesData, {
        transaction,
      });

      await transaction.commit();

      return await this.productCategoryRepository.findAll({
        where: { product_id: dto.product_id },
        include: [{ model: Category }, { model: Product }],
      });
    } catch (e: unknown) {
      await transaction.rollback();
      Sentry.captureException(e);
      throw new ConflictException(
        'Произошла ошибка в добавлении категорий продукту',
      );
    }
  }
}
