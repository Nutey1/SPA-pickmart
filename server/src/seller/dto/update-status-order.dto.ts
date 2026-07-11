import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';

export enum Status {
  delivered = 'delivered',
  transit = 'transit',
}

export default class UpdateStatusDto {
  @ApiProperty({ example: 'delivered', description: 'Статус заказа' })
  @IsEnum(Status)
  readonly status: 'delivered' | 'transit';
}
