import * as commentRepository from '../repositories/comment.repository.js';
import * as postService from '../services/post.service.js';
import { ApiError } from '../utils/ApiError.js';

async function getCommentOrThrow(commentId) {
  const comment = await commentRepository.findByCommentId(commentId);

  if (!comment) {
    throw new ApiError(404, 'Comment not found');
  }

  return comment;
}

function ensureCanModify(comment, actor) {
  const isAdmin = actor.role?.toUpperCase() === 'ADMIN';
  const isOwner = comment.userId === actor.userId;

  if (!isAdmin && !isOwner) {
    throw new ApiError(403, 'Forbidden');
  }
}

export async function createComment(postId, actor, commentData) {
  const post = await postService.getPostById(postId, actor);

  if (post.status === 'DRAFT') {
    throw new ApiError(400, 'Cannot comment on an unpublished post');
  }

  return commentRepository.create({
    postId,
    userId: actor.userId,
    ...commentData,
  });
}

export async function getComments(page, limit) {
  const skip = (page - 1) * limit;

  const { comments, total } = await commentRepository.findAll(skip, limit);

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

export async function getCommentsByPostId(postId, actor, page, limit) {
  await postService.getPostById(postId, actor);

  const skip = (page - 1) * limit;

  const { comments, total } = await commentRepository.findByPostId(
    postId,
    skip,
    limit,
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
  const comment = await getCommentOrThrow(commentId);
  ensureCanModify(comment, actor);
  return commentRepository.update(commentId, commentData);
}

export async function deleteComment(commentId, actor) {
  const comment = await getCommentOrThrow(commentId);
  ensureCanModify(comment, actor);
  return commentRepository.destroy(commentId);
}
