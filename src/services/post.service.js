import * as postRepository from '../repositories/post.repository.js';
import { ApiError } from '../utils/ApiError.js';

export async function createPost(authorId, postData) {
  return postRepository.create({
    ...postData,
    authorId: authorId,
  });
}

export async function getPosts(authorId, page, limit) {
  const filters = {};
  const skip = (page - 1) * limit;
  const take = limit;

  if (typeof authorId === 'number') {
    filters.authorId = authorId;
  }

  const { posts, total } = await postRepository.findAll(filters, skip, take);

  const totalPages = Math.ceil(total / limit);

  return {
    posts,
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

export async function getPostById(postId) {
  return postRepository.findById(postId);
}

export async function updatePost(postId, actor, newPostData) {
  const post = await postRepository.findById(postId);

  if (!post) {
    throw new ApiError(404, 'Post not found');
  }

  const isAuthor = post.authorId === actor.userId;
  const isAdmin = actor.role.toUpperCase() === 'ADMIN';

  if (!isAuthor && !isAdmin) {
    throw new ApiError(403, 'Forbidden');
  }

  return postRepository.update(postId, newPostData);
}

export async function deletePost(postId, actor) {
  const post = await postRepository.findById(postId);

  if (!post) {
    throw new ApiError(404, 'Post not found');
  }

  const isAuthor = post.authorId === actor.userId;
  const isAdmin = actor.role.toUpperCase() === 'ADMIN';

  if (!isAuthor && !isAdmin) {
    throw new ApiError(403, 'Forbidden');
  }

  return postRepository.destroy(postId);
}
