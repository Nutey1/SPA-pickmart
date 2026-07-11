import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Category } from '../category/category.model';
import { Product } from '../product/product.model';

interface ProductCategoryCreationAttribute {
  category_id: number;
  product_id: number;
}

@Table({ tableName: 'product_category', timestamps: false })
export class Product_category extends Model<
  Product_category,
  ProductCategoryCreationAttribute
> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    unique: true,
    autoIncrement: true,
  })
  declare id: number;

  @ForeignKey(() => Product)
  @Column({ type: DataType.INTEGER })
  product_id: number;

  @ForeignKey(() => Category)
  @Column({ type: DataType.INTEGER })
  category_id: number;

  @BelongsTo(() => Product)
  product: Product;

  @BelongsTo(() => Category)
  category: Category;
}
