import {
  ConflictException,
  ForbiddenException,
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Order } from './order.model';
import { Sequelize } from 'sequelize-typescript';
import { Op, Transaction } from 'sequelize';
import CreateOrderDto from './dto/create-order.dto';
import { IUserReq } from '../user/interfaces/user.interface';
import { OrderItemsService } from '../order_items/order_items.service';
import { PaymentService } from '../payment/payment.service';
import { ProductService } from '../product/product.service';
import * as Sentry from '@sentry/node';

@Injectable()
export class OrderService {
  constructor(
    @InjectModel(Order) private orderRepository: typeof Order,
    private sequelize: Sequelize,
    private orderItemsService: OrderItemsService,
    @Inject(forwardRef(() => PaymentService))
    private paymentService: PaymentService,
    private productService: ProductService,
  ) {}

  private async createOrder(user_id: number, transaction: Transaction) {
    try {
      const order = await this.orderRepository.findOne({
        where: {
          status: 'pending',
          user_id: user_id,
        },
        transaction,
      });

      if (!order) {
        const createdOrder = await this.orderRepository.create(
          { user_id },
          { transaction },
        );
        return createdOrder;
      }

      return order;
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async addProduct(userReq: IUserReq, dto: CreateOrderDto) {
    const transaction: Transaction = await this.sequelize.transaction();
    try {
      const order = await this.createOrder(userReq.id, transaction);
      if (!order) {
        throw new NotFoundException('Не удалось создать и найти вашу корзину');
      }

      const product = await this.productService.checkProduct(dto.product_id);

      if (!product) {
        throw new NotFoundException(`Товар с id ${dto.product_id} не найден`);
      }

      const addItem = await this.orderItemsService.addItemInOrder(
        order.id,
        dto.quantity,
        dto.product_id,
        transaction,
      );

      await transaction.commit();

      return { order, addItem };
    } catch (e: unknown) {
      Sentry.captureException(e);
      await transaction.rollback();
      throw new ConflictException('Не удалось добавить товар в корзину');
    }
  }

  async getOrderPending(userReq: IUserReq) {
    const transaction: Transaction = await this.sequelize.transaction();
    try {
      const order = await this.createOrder(userReq.id, transaction);
      await transaction.commit();

      const data = {
        order_id: order.id,
        status: order.status,
        user_id: order.user_id,
      };

      const items = await this.orderItemsService.getAllByOrderId(order.id);

      return {
        data: data,
        items: items,
      };
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async getOrderByid(order_id: number) {
    try {
      const order = await this.orderRepository.findByPk(order_id);

      return order;
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async getAllOrder(userReq: IUserReq) {
    try {
      return await this.orderRepository.findAll({
        where: {
          user_id: userReq.id,
          status: { [Op.ne]: 'pending' },
        },
      });
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw new NotFoundException('Ошибка в получии ваших заказов');
    }
  }

  async checkOrder(userReq: IUserReq, id: number) {
    try {
      const order = await this.orderRepository.findOne({
        where: { user_id: userReq.id, id },
      });
      if (!order) {
        throw new ForbiddenException('Корзина не ваша или не существует');
      }

      const items = await this.orderItemsService.getAllByOrderId(id);

      return {
        order,
        items,
      };
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async payment(userReq: IUserReq) {
    try {
      const order = await this.getOrderPending(userReq);
      if (!order || order.items.length === 0) {
        throw new NotFoundException('В заказе отсутствуют товары');
      }
      const sum = order.items.reduce((acc, n) => {
        const { product, quantity } = n.get();
        return acc + Number(product.price * quantity);
      }, 0);

      return await this.paymentService.createPayload(
        String(sum.toFixed(2)),
        order.data.order_id,
      );
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async setStatus(
    order_id: number,
    payment_id: string,
    status: 'success' | 'failed',
  ) {
    try {
      const order = await this.getOrderByid(order_id);
      if (!order) {
        throw new NotFoundException(
          'Произошла ошибка заказа такого не сущесвует',
        );
      }

      order.codePayment = payment_id;
      order.status = status;
      await order.save();

      return order;
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async deleteProduct(userReq: IUserReq, order_item_id: number) {
    try {
      const transaction: Transaction = await this.sequelize.transaction();
      const order = await this.createOrder(userReq.id, transaction);
      await this.orderItemsService.deleteItemAtOrder(order.id, order_item_id);
      return { message: 'OK' };
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }
}
