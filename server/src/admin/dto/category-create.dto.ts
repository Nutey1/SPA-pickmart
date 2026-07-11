import { IsString } from 'class-validator';

export default class CreateCategoryDto {
  @IsString()
  readonly title: string;

  @IsString()
  readonly description: string;
}
