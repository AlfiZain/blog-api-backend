import { body } from 'express-validator';

export const commentValidation = [
  body('content').trim().notEmpty().withMessage('Content is required'),
];
