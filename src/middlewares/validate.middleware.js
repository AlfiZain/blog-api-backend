import { validationResult } from 'express-validator';
import { ApiError } from '../utils/ApiError.js';

export function validate(req, res, next) {
  const errors = validationResult(req);

  if (errors.isEmpty()) {
    return next();
  }

  const extractedErrors = {};
  errors.array().forEach((error) => {
    extractedErrors[error.path] = error.msg;
  });

  throw new ApiError(422, 'Validation failed', extractedErrors);
}
