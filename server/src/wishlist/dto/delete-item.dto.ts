import { IsInt } from 'class-validator';

export default class DeleteItemDto {
  @IsInt()
  readonly wishlist_id: number;
}
