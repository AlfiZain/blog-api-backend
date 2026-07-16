import { Router } from 'express';
import * as postController from '../controllers/post.controller.js';
import {
  authenticateOptional,
  authenticateUser,
  authorizeRoles,
} from '../middlewares/auth.middleware.js';
import { postValidation } from '../validators/post.validator.js';
import { validate } from '../middlewares/validate.middleware.js';
import { nestedCommentRouter } from './comment.route.js';

const postRouter = Router();

postRouter.get('/', authenticateOptional, postController.getPosts);
postRouter.get('/:postId', postController.getPostById);
postRouter.post(
  '/',
  authenticateUser,
  authorizeRoles('ADMIN'),
  postValidation,
  validate,
  postController.createPost,
);
postRouter.put(
  '/:postId',
  authenticateUser,
  authorizeRoles('ADMIN'),
  postValidation,
  validate,
  postController.updatePost,
);
postRouter.delete(
  '/:postId',
  authenticateUser,
  authorizeRoles('ADMIN'),
  postController.deletePost,
);

postRouter.use('/:postId/comments', nestedCommentRouter);

export default postRouter;
