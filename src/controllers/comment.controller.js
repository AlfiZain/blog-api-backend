import { matchedData } from 'express-validator';
import * as commentService from '../services/comment.service.js';
import { ApiError } from '../utils/ApiError.js';

function getActor(req) {
  const rawUserId = req.user?.sub;
  const userId = rawUserId ? Number(rawUserId) : null;
  return {
    userId: Number.isInteger(userId) && userId > 0 ? userId : null,
    role: req.user?.role,
  };
}

export async function createComment(req, res) {
  const { postId, ...commentData } = matchedData(req);
  const actor = getActor(req);

  if (!actor.userId) {
    throw new ApiError(401, 'Unauthorized');
  }

  const comment = await commentService.createComment(
    postId,
    actor,
    commentData,
  );

  return res.status(201).json({
    success: true,
    message: 'Comment created successfully',
    data: comment,
  });
}

export async function getComments(req, res) {
  const { page = 1, limit = 10 } = matchedData(req);

  const { comments, pagination } = await commentService.getComments(
    page,
    limit,
  );

  return res.status(200).json({
    success: true,
    data: comments,
    pagination,
  });
}

export async function getCommentsByPostId(req, res) {
  const { postId, page = 1, limit = 10 } = matchedData(req);
  const actor = getActor(req);

  const { comments, pagination } = await commentService.getCommentsByPostId(
    postId,
    actor,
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
  const { commentId, ...commentData } = matchedData(req);
  const actor = getActor(req);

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
  const { commentId } = matchedData(req);
  const actor = getActor(req);

  await commentService.deleteComment(commentId, actor);

  return res.status(200).json({
    success: true,
    message: 'Comment deleted successfully',
  });
}
