import { ApiError } from './ApiError.js';
import { Prisma } from '../../generated/prisma/index.js';

export function mapError(error) {
  if (error instanceof ApiError) {
    return error;
  }

  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return jsonError();
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    return mapPrismaError(error);
  }

  return new ApiError(500, 'Internal Server Error');
}

function jsonError() {
  return new ApiError(
    400,
    'Invalid request body. Please check your JSON syntax and Content-Type header.',
  );
}

function mapPrismaError(error) {
  const target = error.meta?.target ? `(${error.meta.target})` : '';

  switch (error.code) {
    case 'P2002': {
      return new ApiError(409, `Resource already exists ${target}`);
    }
    case 'P2025': {
      return new ApiError(404, 'Resource not found');
    }
    default: {
      return new ApiError(500, 'Database error');
    }
  }
}
