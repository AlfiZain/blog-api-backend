import { body, param, query } from 'express-validator';

export const postValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ min: 1, max: 125 })
    .withMessage('Title must be 1-125 characters'),

  body('content').trim().notEmpty().withMessage('Content is required'),

  body('status')
    .optional()
    .isIn(['DRAFT', 'PUBLISHED'])
    .withMessage('Status must be DRAFT or PUBLISHED'),
];

export const validatePostId = [
  param('postId')
    .isInt({ min: 1 })
    .withMessage('Post ID must be a positive integer')
    .toInt(),
];

export const validateGetPostsQuery = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer')
    .toInt(),
  query('limit')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Limit must be a positive integer')
    .toInt(),
  query('author')
    .optional()
    .custom((value) => {
      if (value.toLowerCase() === 'me') return true;
      const parsed = Number(value);
      if (!Number.isInteger(parsed) || parsed <= 0) {
        throw new Error('Author query must be "me" or a positive integer');
      }
      return true;
    }),
];
