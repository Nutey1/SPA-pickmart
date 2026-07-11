import { Injectable, NotFoundException } from '@nestjs/common';
import CreateProductDto from './dto/product-create.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Product } from './product.model';
import { FilesService } from '../files/files.service';
import { CategoryService } from '../category/category.service';
import { ProductCategoryService } from '../product_category/product_category.service';
import { IUserReq } from '../user/interfaces/user.interface';
import { Op, Order, Transaction, WhereOptions } from 'sequelize';
import { Sequelize } from 'sequelize-typescript';
import BlockProductDto from '../admin/dto/block-roduct.dto';
import UnblockProductDto from '../admin/dto/unblock-product.dto';
import UpdateProductDto from './dto/product-update.dto';
import * as Sentry from '@sentry/node';
import { ProductUpdateData } from '../types/types';

@Injectable()
export class ProductService {
  constructor(
    @InjectModel(Product) private productRepository: typeof Product,
    private fileService: FilesService,
    private categoryService: CategoryService,
    private productCategoryService: ProductCategoryService,
    private sequelize: Sequelize,
    // @Inject('CACHE_MANAGER') private cacheManager: Cache,
  ) {}

  async createProduct(
    userReq: IUserReq,
    dto: CreateProductDto,
    image: Express.Multer.File,
  ) {
    const transaction: Transaction = await this.sequelize.transaction();
    try {
      const fileName = await this.fileService.createFile(image);
      const product = await this.productRepository.create(
        {
          ...dto,
          image: fileName,
          user_id: userReq.id,
        },
        { transaction },
      );

      await transaction.commit();

      return product;
    } catch (e: unknown) {
      Sentry.captureException(e);
      await transaction.rollback();
      throw new Error('Ошибка в транзакции(создание продукта)');
    }
  }

  async findProductByCategory(title: string) {
    const category = await this.categoryService.findOneCategoryByTitle(title);
    if (!category) {
      throw new NotFoundException('Категория не найдена');
    }

    const products = await this.productCategoryService.findProductsByIdCategory(
      category.id,
    );
    return products;
  }

  async checkProduct(product_id: number) {
    const product = await this.productRepository.findOne({
      where: { id: product_id },
    });
    if (!product) {
      throw new NotFoundException('Данного продукта не существует');
    }
    return product;
  }

  async getAllProducts(query: {
    page?: number;
    limit?: number;
    min?: number;
    max?: number;
    sort?: string;
    search?: string;
  }) {
    try {
      const {
        page = 1,
        limit = 5,
        min = 0,
        max = 99999999,
        sort,
        search,
      } = query;

      const offset = (page - 1) * limit;
      const where: WhereOptions<Product> = {};

      if (min !== undefined || max !== undefined) {
        where.price = {};
        if (min !== undefined) where.price[Op.gte] = min;
        if (max !== undefined) where.price[Op.lte] = max;
      }

      let order: Order = [];
      switch (sort) {
        case 'price_asc':
          order = [['price', 'ASC']];
          break;
        case 'price_desc':
          order = [['price', 'DESC']];
          break;
        case 'title_asc':
          order = [['title', 'ASC']];
          break;
        case 'title_desc':
          order = [['title', 'DESC']];
          break;
        default:
          order = [['id', 'ASC']];
          break;
      }

      if (search) {
        where[Op.or] = [
          { title: { [Op.like]: `%${search}%` } },
          { description: { [Op.like]: `%${search}%` } },
        ];
      }

      const { count, rows } = await this.productRepository.findAndCountAll({
        where,
        limit,
        offset,
        order,
      });

      return {
        products: rows,
        total: count,
        page: page,
        totalPages: Math.ceil(count / limit),
        limit: limit,
      };
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async getProductById(product_id: number) {
    try {
      const product = await this.productRepository.findByPk(product_id);
      if (!product) {
        throw new NotFoundException('Данного продукта не существует');
      }
      return product;
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async blockProduct(dto: BlockProductDto) {
    try {
      const product = await this.productRepository.findByPk(dto.product_id);
      if (!product) {
        throw new NotFoundException('Данного продукта не существует');
      }
      product.status = 'blocked';
      product.blockReason = dto.blockReason;
      return await product.save();
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async unblockProduct(dto: UnblockProductDto) {
    try {
      const product = await this.productRepository.findByPk(dto.product_id);
      if (!product) {
        throw new NotFoundException('Данного продукта не существует');
      }
      product.status = 'active';
      product.blockReason = '';
      return await product.save();
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async updateProduct(
    userReq: IUserReq,
    product_id: number,
    dto: UpdateProductDto,
    imageFile: Express.Multer.File,
  ) {
    try {
      const product = await this.productRepository.findOne({
        where: { user_id: userReq.id, id: product_id },
      });
      if (!product) {
        throw new NotFoundException('Данного продукта не существует');
      }

      const updateData: Partial<ProductUpdateData> = {};
      if (dto.title) updateData.title = dto.title;
      if (dto.description) updateData.description = dto.description;
      if (dto.price) updateData.price = dto.price;
      if (imageFile) {
        if (product.image) {
          await this.fileService.deleteFile(product.image);
        }
        const fileName = await this.fileService.createFile(imageFile);
        updateData.image = fileName;
      }

      if (Object.keys(updateData).length === 0) {
        return product;
      }

      await product.update(updateData);
      return await product.save();
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async frezeProduct(userReq: IUserReq, product_id: number) {
    try {
      const product = await this.productRepository.findOne({
        where: { user_id: userReq.id, id: product_id },
      });
      if (!product) {
        throw new NotFoundException('Данного продукта не существует');
      }
      product.status = 'frozen';
      return await product.save();
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }
}
