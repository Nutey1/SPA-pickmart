import {
  BelongsTo,
  BelongsToMany,
  Column,
  DataType,
  ForeignKey,
  HasMany,
  Model,
  Table,
} from 'sequelize-typescript';
import { Category } from '../category/category.model';
import { Product_category } from '../product_category/product_category.model';
import { Reviews } from '../reviews/reviews.model';
// import { Product_category } from "src/product_category/product_category.model";
import { User } from '../user/user.model';
import { Wishlist } from '../wishlist/wishlist.model';

interface ProductCreateionAtribute {
  title: string;
  description: string;
  price: number;
  image: string;
  user_id: number;
}

@Table({ tableName: 'product' })
export class Product extends Model<Product, ProductCreateionAtribute> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    unique: true,
    autoIncrement: true,
  })
  declare id: number;

  @Column({ type: DataType.STRING, allowNull: false })
  declare title: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare description: string;

  @Column({ type: DataType.INTEGER, allowNull: false })
  declare price: number;

  @Column({ type: DataType.STRING, allowNull: false })
  declare image: string;

  @Column({
    type: DataType.ENUM('active', 'frozen', 'blocked'),
    allowNull: false,
    defaultValue: 'active',
  })
  declare status: 'active' | 'frozen' | 'blocked';

  @Column({ type: DataType.STRING, allowNull: true })
  declare blockReason: string;

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare user_id: number;

  @BelongsTo(() => User)
  declare user: User;

  @BelongsToMany(() => Category, () => Product_category)
  declare categories: Category[];

  @HasMany(() => Wishlist)
  wishlist_items: Wishlist[];

  @HasMany(() => Reviews)
  review_items: Reviews[];
}
