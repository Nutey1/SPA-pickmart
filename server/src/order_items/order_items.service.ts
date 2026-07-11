import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Order_items } from './order_items.model';
import { Transaction } from 'sequelize';
import { Product } from '../product/product.model';
import * as Sentry from '@sentry/node';

@Injectable()
export class OrderItemsService {
  constructor(
    @InjectModel(Order_items) private orderItemsRepository: typeof Order_items,
  ) {}

  async addItemInOrder(
    order_id: number,
    quantity: number,
    product_id: number,
    transaction: Transaction,
  ) {
    try {
      const order_item = await this.orderItemsRepository.findOne({
        where: { order_id, product_id },
      });
      if (order_item) {
        order_item.quantity += quantity;
        return await order_item.save();
      }

      return await this.orderItemsRepository.create(
        { order_id, product_id, quantity },
        { transaction },
      );
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw new ConflictException('Не удалось добавить товар в корзину');
    }
  }

  async getAllByOrderId(order_id: number) {
    try {
      return await this.orderItemsRepository.findAll({
        where: { order_id },
        include: [{ model: Product }],
      });
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw new NotFoundException('Не удалось найти заказы');
    }
  }

  async checkItem(order_id: number) {
    try {
      const item = await this.orderItemsRepository.findByPk(order_id);
      if (!item)
        throw new NotFoundException('Не удалось найти продукт в заказе');
      return item;
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw new NotFoundException('Не удалось найти продукт в заказе');
    }
  }

  async deleteItemAtOrder(order_id: number, order_item_id: number) {
    try {
      const item = await this.checkItem(order_item_id);
      if (item.order_id !== order_id) {
        throw new ConflictException('Товар не принадлежит вашей корзины');
      }
      await item.destroy();
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw new ConflictException('Не удалось удалить товар из корзины');
    }
  }
}
