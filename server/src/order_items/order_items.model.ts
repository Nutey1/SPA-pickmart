import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Order } from '../order/order.model';
import { Product } from '../product/product.model';

interface OrderItemsCreationAttribute {
  order_id: number;
  product_id: number;
  quantity: number;
  // price: number
}

@Table({ tableName: 'order_items', timestamps: true })
export class Order_items extends Model<
  Order_items,
  OrderItemsCreationAttribute
> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    unique: true,
    autoIncrement: true,
  })
  declare id: number;

  @ForeignKey(() => Order)
  @Column({ type: DataType.INTEGER })
  declare order_id: number;

  @ForeignKey(() => Product)
  @Column({ type: DataType.INTEGER })
  declare product_id: number;

  @Column({ type: DataType.INTEGER, allowNull: false })
  declare quantity: number;

  @Column({
    type: DataType.ENUM('delivered', 'success', 'pending', 'failed', 'transit'),
    defaultValue: 'pending',
  })
  declare status: 'delivered' | 'success' | 'pending' | 'failed' | 'transit';

  // @Column({type: DataType.DECIMAL(10, 2), allowNull: false})
  // declare price: number;

  @BelongsTo(() => Order)
  order: Order;

  @BelongsTo(() => Product)
  product: Product;
}
