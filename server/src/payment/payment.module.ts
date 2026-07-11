import { forwardRef, Module } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { PaymentController } from './payment.controller';
import { OrderModule } from '../order/order.module';

@Module({
  providers: [PaymentService],
  imports: [forwardRef(() => OrderModule)],
  controllers: [PaymentController],
  exports: [PaymentService],
})
export class PaymentModule {}
