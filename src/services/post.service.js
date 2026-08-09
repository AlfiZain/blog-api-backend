import * as postRepository from '../repositories/post.repository.js';
import { ApiError } from '../utils/ApiError.js';

async function getPostOrThrow(postId) {
  const post = await postRepository.findById(postId);

  if (!post) {
    throw new ApiError(404, 'Post not found');
  }

  return post;
}

function ensureCanView(post, actor) {
  const isAdmin = actor?.role?.toUpperCase() === 'ADMIN';

  if (isAdmin) return;

  const isPublished = post.status.toUpperCase() === 'PUBLISHED';
  const isAuthor = post.authorId === actor?.userId;

  if (!isPublished && !isAuthor) {
    throw new ApiError(404, 'Post not found');
  }
}

function ensureCanModify(post, actor) {
  const isAdmin = actor.role?.toUpperCase() === 'ADMIN';
  const isAuthor = post.authorId === actor.userId;

  if (!isAdmin && !isAuthor) {
    throw new ApiError(403, 'Forbidden');
  }
}

function getAccessFilter(actor) {
  const isGuest = !actor.userId;
  const isUser = actor.role?.toUpperCase() === 'USER';
  if (isGuest) {
    return { status: 'PUBLISHED' };
  }

  if (isUser) {
    return {
      OR: [
        { status: 'PUBLISHED' },
        { status: 'DRAFT', authorId: actor.userId },
      ],
    };
  }

  return {};
}

export async function createPost(authorId, postData) {
  const isPublished = postData.status?.toUpperCase() === 'PUBLISHED';

  return postRepository.create({
    ...postData,
    authorId,
    publishedAt: isPublished ? postData.publishedAt || new Date() : null,
  });
}

export async function getPosts(authorId, actor, page, limit) {
  const filters = {};
  const skip = (page - 1) * limit;

  if (typeof authorId === 'number') {
    filters.authorId = authorId;
  }

  filters.AND = [getAccessFilter(actor)];

  const { posts, total } = await postRepository.findAll(filters, skip, limit);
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

export async function getPostById(postId, actor) {
  const post = await getPostOrThrow(postId);
  ensureCanView(post, actor);
  return post;
}

export async function updatePost(postId, actor, newPostData) {
  const post = await getPostOrThrow(postId);
  ensureCanModify(post, actor);
  const isPublished = newPostData.status?.toUpperCase() === 'PUBLISHED';

  return postRepository.update(postId, {
    ...newPostData,
    publishedAt: isPublished ? newPostData.publishedAt || new Date() : null,
  });
}

export async function deletePost(postId, actor) {
  const post = await getPostOrThrow(postId);
  ensureCanModify(post, actor);

  return postRepository.destroy(postId);
}

export async function publishPost(postId, actor) {
  const post = await getPostOrThrow(postId);
  ensureCanModify(post, actor);

  return postRepository.updateStatus(postId, 'PUBLISHED', new Date());
}

export async function unpublishPost(postId, actor) {
  const post = await getPostOrThrow(postId);
  ensureCanModify(post, actor);

  return postRepository.updateStatus(postId, 'DRAFT', null);
}
