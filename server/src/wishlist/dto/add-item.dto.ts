import { IsInt } from 'class-validator';

export default class AddItemDto {
  /*{
    "id": 1,
        "user_id": 4,
            "product_id": 1,
                "createdAt": "2026-04-07T14:40:36.648Z"
}*/
  @IsInt()
  readonly product_id: number;
}
