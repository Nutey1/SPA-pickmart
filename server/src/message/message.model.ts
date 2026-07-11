import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { User } from '../user/user.model';
import { Chat } from './chat.model';

interface MessageCreateionAtribute {
  text: string;
  user_id: number;
  chat_id: number;
}

@Table({ tableName: 'message', timestamps: true })
export class Message extends Model<Message, MessageCreateionAtribute> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    unique: true,
    autoIncrement: true,
  })
  declare id: number;

  @Column({ type: DataType.TEXT, allowNull: false })
  declare text: string;

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare user_id: number;

  @BelongsTo(() => User, { foreignKey: 'user_id', as: 'user' })
  declare user: User;

  @ForeignKey(() => Chat)
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare chat_id: number;

  @BelongsTo(() => Chat)
  declare chat: Chat;
}
