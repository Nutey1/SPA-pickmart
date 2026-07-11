import { Controller, Post, Req } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { ApiTags } from '@nestjs/swagger';
import type { IBodyYooKassa } from '../types/types';

@Controller('payment')
@ApiTags('Вебхук yoomoney')
export class PaymentController {
  constructor(private paymentService: PaymentService) {}

  @Post('/notifications')
  notification(@Req() req: IBodyYooKassa) {
    return this.paymentService.notifications(req.body);
  }
}
