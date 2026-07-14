import { body } from 'express-validator';

export const postValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ min: 1, max: 125 })
    .withMessage('Title must be 1-125 characters'),

  body('content').trim().notEmpty().withMessage('Content is required'),

  body('published')
    .exists()
    .withMessage('Published field is required')
    .isBoolean()
    .withMessage('Invalid published value'),
];
