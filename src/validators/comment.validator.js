import { body, param, query } from 'express-validator';

export const commentValidation = [
  body('content').trim().notEmpty().withMessage('Content is required'),
];

export const validatePostIdParam = [
  param('postId')
    .isInt({ min: 1 })
    .withMessage('Post ID must be a positive integer')
    .toInt(),
];

export const validateCommentIdParam = [
  param('commentId')
    .isInt({ min: 1 })
    .withMessage('Comment ID must be a positive integer')
    .toInt(),
];

export const validateGetCommentsQuery = [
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
];
