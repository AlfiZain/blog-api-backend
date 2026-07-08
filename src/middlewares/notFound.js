import { ApiError } from '../utils/ApiError';

export function notFound(req, res, next) {
  next(new ApiError(404, 'Route not found'));
}
