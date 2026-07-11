import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { User } from '../user/user.model';
import { MailerAttributeCreate } from './interfaces/mailer-create.interface';

@Table({ tableName: 'mailer' })
export default class Mailer extends Model<Mailer, MailerAttributeCreate> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    unique: true,
    autoIncrement: true,
  })
  declare id: number;

  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  declare refreshCode: string;

  @Column({ type: DataType.DATE, allowNull: false })
  declare expiresAt: Date;

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER })
  declare user_id: number;

  @BelongsTo(() => User)
  user: User;
}
