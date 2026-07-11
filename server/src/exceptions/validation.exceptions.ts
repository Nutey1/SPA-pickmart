import { HttpException, HttpStatus } from '@nestjs/common';

export class ValidationException extends HttpException {
  message: string;

  constructor(errors: string[]) {
    super({ messaeg: 'Ошибка валидации', errors }, HttpStatus.BAD_REQUEST);
  }
}
