import { Router } from 'express';
import * as postController from '../controllers/post.controller.js';
import {
  authenticateOptional,
  authenticateUser,
  authorizeRoles,
} from '../middlewares/auth.middleware.js';
import {
  postValidation,
  validatePostId,
  validateGetPostsQuery,
} from '../validators/post.validator.js';
import { validate } from '../middlewares/validate.middleware.js';
import { nestedCommentRouter } from './comment.route.js';

const postRouter = Router();

postRouter.get(
  '/',
  authenticateOptional,
  validateGetPostsQuery,
  validate,
  postController.getPosts,
);

postRouter.get(
  '/:postId',
  authenticateOptional,
  validatePostId,
  validate,
  postController.getPostById,
);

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
  validatePostId,
  postValidation,
  validate,
  postController.updatePost,
);

postRouter.delete(
  '/:postId',
  authenticateUser,
  authorizeRoles('ADMIN'),
  validatePostId,
  validate,
  postController.deletePost,
);

postRouter.patch(
  '/:postId/publish',
  authenticateUser,
  authorizeRoles('ADMIN'),
  validatePostId,
  validate,
  postController.publishPost,
);

postRouter.patch(
  '/:postId/unpublish',
  authenticateUser,
  authorizeRoles('ADMIN'),
  validatePostId,
  validate,
  postController.unpublishPost,
);

postRouter.use('/:postId/comments', nestedCommentRouter);

export default postRouter;
