import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  HasMany,
  Model,
  Table,
} from 'sequelize-typescript';
import { Order_items } from '../order_items/order_items.model';
import { User } from '../user/user.model';

interface OrderCreationAttribute {
  user_id: number;
}

@Table({ tableName: 'order' })
export class Order extends Model<Order, OrderCreationAttribute> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    unique: true,
    autoIncrement: true,
  })
  declare id: number;

  @Column({
    type: DataType.ENUM('delivered', 'success', 'pending', 'failed', 'transit'),
    defaultValue: 'pending',
  })
  declare status: 'delivered' | 'success' | 'pending' | 'failed' | 'transit';

  @Column({ type: DataType.STRING, allowNull: true })
  declare codePayment: string;

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER })
  declare user_id: number;

  // @ForeignKey(() => Order_items)
  // @Column({type: DataType.INTEGER})
  // declare items_id: number

  @BelongsTo(() => User)
  user: User;

  @HasMany(() => Order_items)
  items: Order_items;
}
