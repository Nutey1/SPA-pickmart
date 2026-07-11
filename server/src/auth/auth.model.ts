import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { User } from '../user/user.model';
import { AuthCreateToken } from './interfaces/auth-create.interface';

@Table({ tableName: 'auth' })
export default class Auth extends Model<Auth, AuthCreateToken> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    unique: true,
    autoIncrement: true,
  })
  declare id: number;

  @Column({ type: DataType.STRING, allowNull: true })
  declare refreshToken: string;

  @Column({ type: DataType.DATE, allowNull: true })
  declare expiresAt: Date;

  @Column({ type: DataType.STRING, allowNull: true })
  declare ip_address: string;

  @Column({ type: DataType.STRING, allowNull: true })
  declare browser: string;

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER })
  declare user_id: number;

  @BelongsTo(() => User)
  user: User;
}
