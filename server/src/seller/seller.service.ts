import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Product } from '../product/product.model';
import { IUserReq } from '../user/interfaces/user.interface';
import CreateProductDto from './dto/create-product.dto';
import { Order } from '../order/order.model';
import UpdateStatusDto from './dto/update-status-order.dto';
import { Order_items } from '../order_items/order_items.model';
import * as Sentry from '@sentry/node';
import { ISellerOrderItem } from '../types/types';

@Injectable()
export class SellerService {
  constructor(
    @InjectModel(Product) private productRepository: typeof Product,
    @InjectModel(Order) private orderRepository: typeof Order,
    @InjectModel(Order_items) private orderItemRepository: typeof Order_items,
  ) {}

  async getMyProducts(userReq: IUserReq) {
    try {
      return await this.productRepository.findAll({
        where: { user_id: userReq.id },
      });
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async getMyProduct(userReq: IUserReq, product_id: number) {
    try {
      const product = await this.productRepository.findOne({
        where: { user_id: userReq.id, id: product_id },
      });
      if (!product)
        throw new NotFoundException('Такого продукта не существует');
      return product;
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async createProduct(userReq: IUserReq, dto: CreateProductDto) {
    try {
      return await this.productRepository.create({
        user_id: userReq.id,
        ...dto,
      });
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async updateMyProduct(
    userReq: IUserReq,
    product_id: number,
    dto: CreateProductDto,
  ) {
    try {
      const product = await this.productRepository.findOne({
        where: { user_id: userReq.id, id: product_id },
      });
      if (!product)
        throw new NotFoundException('Такого продукта не существует');
      await product.update(dto);
      return product;
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async frezeMyProduct(userReq: IUserReq, product_id: number) {
    try {
      const product = await this.productRepository.findOne({
        where: { user_id: userReq.id, id: product_id },
      });
      if (!product)
        throw new NotFoundException('Такого продукта не существует');
      product.status = 'frozen';
      return await product.save();
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async getOrders(userReq: IUserReq) {
    try {
      const myProducts = await this.getMyProducts(userReq);
      if (!myProducts || myProducts.length === 0) {
        return [];
      }
      const myProductIds = myProducts.map((product) => product.id);

      const orderItems = await this.orderItemRepository.findAll();
      const myOrderItems = orderItems.filter((item) =>
        myProductIds.includes(item.product_id),
      );
      if (myOrderItems.length === 0) {
        return [];
      }
      const orderIds = [...new Set(myOrderItems.map((item) => item.order_id))];
      const orders = await this.orderRepository.findAll({
        where: {
          id: orderIds,
        },
      });
      const result: ISellerOrderItem[] = [];
      for (const order of orders) {
        const itemsInThisOrder = myOrderItems.filter(
          (item) => item.order_id === order.id,
        );

        for (const item of itemsInThisOrder) {
          const product = myProducts.find((p) => p.id === item.product_id);

          if (product) {
            result.push({
              order_item_id: item.id,
              order_id: order.id,
              title: product.title,
              quantity: item.quantity,
              price: product.price,
              item_status: item.status,
              order_status: order.status,
              // createdAt: order.createdAt,
            });
          }
        }
      }

      return result;
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async getOrder(userReq: IUserReq, order_id: number) {
    try {
      const order = await this.orderRepository.findOne({
        where: { status: 'success', id: order_id },
        include: [
          {
            model: Product,
            where: {
              user_id: userReq.id,
            },
            required: true,
          },
        ],
      });
      if (!order) throw new NotFoundException('Данного заказа не существует');
      return order;
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async updateStatusItemOrder(
    userReq: IUserReq,
    order_item_id: number,
    dto: UpdateStatusDto,
  ) {
    try {
      const orderItem = await this.orderItemRepository.findByPk(order_item_id);

      if (!orderItem) {
        throw new NotFoundException('Товар в заказе не найден');
      }

      const product = await this.productRepository.findByPk(
        orderItem.product_id,
      );

      if (!product) {
        throw new NotFoundException('Продукт не найден');
      }

      if (product.user_id !== userReq.id) {
        throw new ForbiddenException(
          'Вы не можете изменить статус этого товара',
        );
      }

      orderItem.status = dto.status;
      await orderItem.save();

      return {
        success: true,
        message: 'Статус обновлен',
        order_item: orderItem,
      };
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }
}
