import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  BadRequestException,
} from '@nestjs/common';
import { validate } from 'class-validator';
import { plainToClass } from 'class-transformer';

@Injectable()
export class CustomValidationPipe implements PipeTransform<any> {
  async transform(value: any, metadata: ArgumentMetadata) {
    if (!metadata.type || metadata.type !== 'body') {
      return value;
    }

    const { metatype } = metadata;
    if (!metatype || !this.toValidate(metatype)) {
      return value;
    }

    const object = plainToClass(metatype, value);
    const errors = await validate(object);

    if (errors.length > 0) {
      const messages = errors
        .map(
          (error) =>
            `${error.property}: ${Object.values(error.constraints || {}).join(', ')}`,
        )
        .join('; ');

      throw new BadRequestException({
        error: 'VALIDATION_ERROR',
        message: messages,
        details: errors,
      });
    }

    return object;
  }

  private toValidate(metatype: any): boolean {
    const types: (Function | null)[] = [String, Boolean, Number, Array, Object];
    return !types.includes(metatype);
  }
}
