import { applyDecorators, SetMetadata, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../guard/auth.guard';
import {
  ApiBearerAuth,
  ApiUnauthorizedResponse,
  ApiForbiddenResponse,
  ApiInternalServerErrorResponse,
  ApiBadRequestResponse,
} from '@nestjs/swagger';

export const Decorator = (...args: string[]) => SetMetadata('decorator', args);

export function Auth() {
  return applyDecorators(
    UseGuards(AuthGuard),
    ApiBearerAuth(),
    ApiUnauthorizedResponse({ description: 'Unauthorized.' }),
    ApiForbiddenResponse({ description: 'Forbidden.' }),
    ApiBadRequestResponse({ description: 'Bad Request.' }),
    ApiInternalServerErrorResponse({ description: 'Internal Server Error.' }),
  );
}
