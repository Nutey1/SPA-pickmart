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

interface ReviewsCreationAttribute {
  user_id: number;
  product_id: number;
  rate: number;
  review: string;
}

@Table({ tableName: 'review', updatedAt: false })
export class Reviews extends Model<Reviews, ReviewsCreationAttribute> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    unique: true,
    autoIncrement: true,
  })
  declare id: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    validate: { min: 1, max: 5 },
  })
  declare rate: number;

  @Column({ type: DataType.STRING, allowNull: false })
  declare review: string;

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
