import { Router } from 'express';
import { authenticateUser } from '../middlewares/auth.middleware.js';
import * as commentController from '../controllers/comment.controller.js';
import { commentValidation } from '../validators/comment.validator.js';
import { validate } from '../middlewares/validate.middleware.js';

export const nestedCommentRouter = Router({ mergeParams: true });
nestedCommentRouter.get('/', commentController.getCommentsByPostId);
nestedCommentRouter.post(
  '/',
  authenticateUser,
  commentValidation,
  validate,
  commentController.createComment,
);

export const commentRouter = Router();
commentRouter.put(
  '/:commentId',
  authenticateUser,
  commentValidation,
  validate,
  commentController.updateComment,
);
commentRouter.delete(
  '/:commentId',
  authenticateUser,
  commentController.deleteComment,
);
