import { matchedData } from 'express-validator';
import * as commentService from '../services/comment.service.js';
import { ApiError } from '../utils/ApiError.js';

export async function createComment(req, res) {
  const commentData = matchedData(req);
  const postId = Number(req.params.postId);
  const userId = Number(req.user.sub);

  if (!Number.isInteger(postId) || postId <= 0) {
    throw new ApiError(400, 'Post ID must be a positive integer');
  }

  if (!Number.isInteger(userId) || userId <= 0) {
    throw new ApiError(400, 'User ID must be a positive integer');
  }

  const comment = await commentService.createComment(
    commentData,
    userId,
    postId,
  );

  return res.status(201).json({
    success: true,
    message: 'Comment created successfully',
    data: comment,
  });
}

export async function getCommentsByPostId(req, res) {
  const postId = Number(req.params.postId);
  const page = req.query.page === undefined ? 1 : Number(req.query.page);
  const limit = req.query.limit === undefined ? 10 : Number(req.query.limit);

  if (!Number.isInteger(postId) || postId <= 0) {
    throw new ApiError(400, 'Post ID must be a positive integer');
  }

  if (
    !Number.isInteger(page) ||
    page < 1 ||
    !Number.isInteger(limit) ||
    limit < 1
  ) {
    throw new ApiError(400, 'Page and limit must be positive integers');
  }

  const { comments, pagination } = await commentService.getCommentsByPostId(
    postId,
    page,
    limit,
  );

  return res.status(200).json({
    success: true,
    data: comments,
    pagination,
  });
}

export async function updateComment(req, res) {
  const commentData = matchedData(req);
  const commentId = Number(req.params.commentId);

  if (!Number.isInteger(commentId) || commentId <= 0) {
    throw new ApiError(400, 'Comment ID must be a positive integer');
  }

  const actor = {
    ownerId: req.user.sub,
    role: req.user.role,
  };

  const comment = await commentService.updateComment(
    commentId,
    actor,
    commentData,
  );

  return res.status(200).json({
    success: true,
    message: 'Comment updated successfully',
    data: comment,
  });
}

export async function deleteComment(req, res) {
  const commentId = Number(req.params.commentId);

  if (!Number.isInteger(commentId) || commentId <= 0) {
    throw new ApiError(400, 'Comment ID must be a positive integer');
  }

  const actor = {
    ownerId: req.user.sub,
    role: req.user.role,
  };

  await commentService.deleteComment(commentId, actor);

  return res.status(200).json({
    success: true,
    message: 'Comment deleted successfully',
  });
}
