import { Column, DataType, HasMany, Model, Table } from 'sequelize-typescript';
import Auth from '../auth/auth.model';
import Mailer from '../mailer/mailer.model';
import { Chat } from '../message/chat.model';
import { Reviews } from '../reviews/reviews.model';
import { Wishlist } from '../wishlist/wishlist.model';
// import { Product } from "src/product/product.model";

interface UserCreationAtribute {
  email: string;
  password: string;
}

@Table({ tableName: 'user', updatedAt: false })
export class User extends Model<User, UserCreationAtribute> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    unique: true,
    autoIncrement: true,
  })
  declare id: number;

  @Column({ type: DataType.STRING, unique: true, allowNull: false })
  declare email: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare password: string;

  @Column({
    type: DataType.ENUM('active', 'frozen', 'blocked', 'waitaccept'),
    allowNull: false,
    defaultValue: 'waitaccept',
  })
  declare status: string;

  @Column({ type: DataType.STRING, allowNull: true })
  declare blockReason: string;

  @Column({
    type: DataType.ENUM('USER', 'ADMIN', 'SELLER'),
    allowNull: false,
    defaultValue: 'USER',
  })
  declare role: string;

  @HasMany(() => Auth)
  refreshTokens: Auth[];

  @HasMany(() => Mailer)
  refreshCodes: Mailer[];

  @HasMany(() => Wishlist)
  wishlist_items: Wishlist[];

  @HasMany(() => Reviews)
  review_items: Reviews[];

  // @HasMany(() => Product)
  // products: Product[];

  // @HasMany(() => Order)
  // orders: Order[];

  @HasMany(() => Chat, { foreignKey: 'user_id', as: 'chats_as_user' })
  declare chats_as_user: Chat[];

  @HasMany(() => Chat, { foreignKey: 'seller_id', as: 'chats_as_seller' })
  declare chats_as_seller: Chat[];
}
