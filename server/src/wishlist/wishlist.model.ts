import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Product } from '../product/product.model';
import { User } from '../user/user.model';
// import { Product } from "src/product/product.model";

interface WishlistCreationAtribute {
  user_id: number;
  product_id: number;
}

@Table({
  tableName: 'wishlist',
  updatedAt: false,
  indexes: [{ unique: true, fields: ['user_id', 'product_id'] }],
})
export class Wishlist extends Model<Wishlist, WishlistCreationAtribute> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    unique: true,
    autoIncrement: true,
  })
  declare id: number;

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare user_id: number;

  @BelongsTo(() => User)
  user: User;

  @ForeignKey(() => Product)
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare product_id: number;

  @BelongsTo(() => Product)
  product: Product;
}
