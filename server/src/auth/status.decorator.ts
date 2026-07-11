import { SetMetadata } from '@nestjs/common';

export const STATUS_KEY = 'status';

export const Status = (...status: string[]) => SetMetadata(STATUS_KEY, status);
