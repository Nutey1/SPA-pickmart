import { ArgumentMetadata, Injectable, PipeTransform } from '@nestjs/common';
import { plainToClass } from 'class-transformer';
import { validate } from 'class-validator';
import { ValidationException } from '../exceptions/validation.exceptions';

@Injectable()
export class ValidationPipe<T extends object = object> implements PipeTransform<
  unknown,
  Promise<T>
> {
  async transform(value: unknown, metadata: ArgumentMetadata): Promise<T> {
    const { metatype } = metadata;

    if (!metatype) {
      return value as T;
    }

    const obj = plainToClass(metatype as new (...args: never[]) => T, value);
    const errors = await validate(obj);

    if (errors.length > 0) {
      const message = errors.map((err) => {
        const constraints = err.constraints
          ? Object.values(err.constraints).join(', ')
          : 'Invalid value';

        return `${err.property} - ${constraints}`;
      });
      throw new ValidationException(message);
    }
    return obj;
  }
}
