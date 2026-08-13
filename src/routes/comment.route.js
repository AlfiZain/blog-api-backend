import { Router } from 'express';
import {
  authenticateOptional,
  authenticateUser,
  authorizeRoles,
} from '../middlewares/auth.middleware.js';
import * as commentController from '../controllers/comment.controller.js';
import {
  commentValidation,
  validatePostIdParam,
  validateCommentIdParam,
  validateGetCommentsQuery,
} from '../validators/comment.validator.js';
import { validate } from '../middlewares/validate.middleware.js';

export const nestedCommentRouter = Router({ mergeParams: true });

nestedCommentRouter.get(
  '/',
  authenticateOptional,
  validatePostIdParam,
  validateGetCommentsQuery,
  validate,
  commentController.getCommentsByPostId,
);

nestedCommentRouter.post(
  '/',
  authenticateUser,
  validatePostIdParam,
  commentValidation,
  validate,
  commentController.createComment,
);

export const commentRouter = Router();

commentRouter.get(
  '/',
  authenticateUser,
  authorizeRoles('ADMIN'),
  validateGetCommentsQuery,
  validate,
  commentController.getComments,
);

commentRouter.put(
  '/:commentId',
  authenticateUser,
  validateCommentIdParam,
  commentValidation,
  validate,
  commentController.updateComment,
);

commentRouter.delete(
  '/:commentId',
  authenticateUser,
  validateCommentIdParam,
  validate,
  commentController.deleteComment,
);
