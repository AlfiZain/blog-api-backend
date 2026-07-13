import { mapError } from '../utils/mapError.js';

export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  console.error(err);

  const error = mapError(err);

  return res.status(error.statusCode).json({
    status: false,
    message: error.message,
    ...(error.errors && { errors: error.errors }),
  });
}
