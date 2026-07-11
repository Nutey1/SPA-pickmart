import {
  BelongsToMany,
  Column,
  DataType,
  Model,
  Table,
} from 'sequelize-typescript';
import { Product } from '../product/product.model';
import { Product_category } from '../product_category/product_category.model';

interface CategoryCreationAttribute {
  title: string;
  description: string;
}

@Table({ tableName: 'category' })
export class Category extends Model<Category, CategoryCreationAttribute> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    unique: true,
    autoIncrement: true,
  })
  declare id: number;

  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  declare title: string;

  @Column({ type: DataType.STRING })
  declare description: string;

  @BelongsToMany(() => Product, () => Product_category)
  declare products: Product[];
}
