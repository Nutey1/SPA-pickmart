import { IsInt } from 'class-validator';

export default class CreateChatDto {
  @IsInt()
  readonly user_id: number;

  @IsInt()
  readonly seller_id: number;
}
