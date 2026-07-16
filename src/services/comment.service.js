import * as commentRepository from '../repositories/comment.repository.js';
import { ApiError } from '../utils/ApiError.js';

export async function createComment(commentData, userId, postId) {
  return commentRepository.create({
    ...commentData,
    userId: userId,
    postId: postId,
  });
}

export async function getCommentsByPostId(postId, page, limit) {
  const skip = (page - 1) * limit;
  const take = limit;

  const { comments, total } = await commentRepository.findByPostId(
    postId,
    skip,
    take,
  );

  const totalPages = Math.ceil(total / limit);

  return {
    comments,
    pagination: {
      totalItems: total,
      totalPages,
      currentPage: page,
      limit,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
}

export async function updateComment(commentId, actor, commentData) {
  const comment = await commentRepository.findByCommentId(commentId);

  if (!comment) {
    throw new ApiError(404, 'Comment not found');
  }

  const isOwner = comment.userId === actor.ownerId;
  const isAdmin = actor.role.toUpperCase() === 'ADMIN';

  if (!isOwner && !isAdmin) {
    throw new ApiError(403, 'Forbidden');
  }

  return commentRepository.update(commentId, commentData);
}

export async function deleteComment(commentId, actor) {
  const comment = await commentRepository.findByCommentId(commentId);

  if (!comment) {
    throw new ApiError(404, 'Comment not found');
  }

  const isOwner = comment.userId === actor.ownerId;
  const isAdmin = actor.role.toUpperCase() === 'ADMIN';

  if (!isOwner && !isAdmin) {
    throw new ApiError(403, 'Forbidden');
  }

  return commentRepository.destroy(commentId);
}
