import { ICreatePayment, YooCheckout } from '@a2seven/yoo-checkout';
import {
  BadRequestException,
  forwardRef,
  Inject,
  Injectable,
} from '@nestjs/common';
import { OrderService } from '../order/order.service';
import * as Sentry from '@sentry/node';
import { IYooKassaPaymentNotification } from '../types/types';

@Injectable()
export class PaymentService {
  private YooKassa: YooCheckout;

  constructor(
    @Inject(forwardRef(() => OrderService))
    private orderService: OrderService,
  ) {
    this.YooKassa = new YooCheckout({
      shopId: String(process.env.YOOKASSA_SHOPID),
      secretKey: String(process.env.YOOKASSA_SECRETKEY),
    });
  }

  async createPayload(value: string, order_id: number) {
    const createPayload: ICreatePayment = {
      amount: {
        value: value,
        currency: 'RUB',
      },
      payment_method_data: {
        type: 'bank_card',
      },
      capture: true,
      confirmation: {
        type: 'redirect',
        return_url: 'http://localhost:5173/profile/order',
      },
      metadata: {
        order_id: order_id,
      },
    };

    try {
      const uuid = await import('uuid');
      const idempotenceKey = uuid.v4();
      const payment = await this.YooKassa.createPayment(
        createPayload,
        idempotenceKey,
      );
      return payment;
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  async notifications(body: IYooKassaPaymentNotification) {
    try {
      // const acceptService = await this.checkIPs(ip);
      // if (!acceptService) throw new ForbiddenException('У данного IP адресса нет доступа к данному запросу')
      if (!body) {
        throw new BadRequestException('Тело запроса пустое');
      }
      if (body.type == 'notification' && body.event == 'payment.succeeded') {
        return await this.orderService.setStatus(
          body.object.metadata.order_id,
          body.object.id,
          'success',
        );
      }

      if (body.type == 'notification' && body.event == 'payment.canceled') {
        return await this.orderService.setStatus(
          body.object.metadata.order_id,
          body.object.id,
          'failed',
        );
      }
    } catch (e: unknown) {
      Sentry.captureException(e);
      throw e;
    }
  }

  private async checkIPs(ip: string) {
    const normaIPs = [
      '185.71.76.0/27',
      '185.71.77.0/27',
      '77.75.153.0/25',
      '77.75.154.128/25',
      '77.75.156.11',
      '77.75.156.35',
      '2a02:5180::/32',
    ];
    const cidr = await import('cidr-tools');
    return normaIPs.some((range) => {
      return cidr.containsCidr(range, ip);
    });
  }
}
