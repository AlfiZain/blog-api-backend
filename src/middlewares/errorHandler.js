import { ApiError } from '../utils/ApiError';

export function errorHandler(err, req, res, next) {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      status: false,
      message: err.message,
      ...(err.errors && { errors: err.errors }),
    });
  }

  console.log(err);

  res.status(500).json({
    success: false,
    message: 'Internal Server Error',
  });
}
