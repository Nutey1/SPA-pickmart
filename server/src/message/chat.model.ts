import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  HasMany,
  Model,
  Table,
} from 'sequelize-typescript';
import { User } from '../user/user.model';
import { Message } from './message.model';

interface ChatCreateionAtribute {
  user_id: number;
  seller_id: number;
}

@Table({
  tableName: 'chat',
  timestamps: true,
  indexes: [
    {
      unique: true,
      fields: ['user_id', 'seller_id'],
    },
  ],
})
export class Chat extends Model<Chat, ChatCreateionAtribute> {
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

  @BelongsTo(() => User, { foreignKey: 'user_id', as: 'user' })
  declare user: User;

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare seller_id: number;

  @BelongsTo(() => User, { foreignKey: 'seller_id', as: 'seller' })
  declare seller: User;

  @HasMany(() => Message)
  declare messages: Message[];
}
