import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export default class TokenResponseDto {
  @ApiProperty({
    example:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NCwiZW1haWwiOiJmb2treXMyMDAwQG1haWwucnUiLCJyb2xlIjoiVVNFUiIsImlhdCI6MTc3NDYzMTk1NywiZXhwIjoxNzc0NzE4MzU3fQ.VBEwDpr6YPK7mEJrln8XJUKddHTYTVwZ96Q4Z6uQBUE',
    description: 'Токен пользователя',
  })
  @IsString()
  readonly token: string;
}
