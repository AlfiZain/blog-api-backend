import { matchedData } from 'express-validator';
import * as postService from '../services/post.service.js';
import { ApiError } from '../utils/ApiError.js';

export async function createPost(req, res) {
  const postData = matchedData(req);
  const authorId = Number(req.user.sub);

  if (!Number.isInteger(authorId) || authorId <= 0) {
    throw new ApiError(400, 'Author ID must be a positive integer');
  }

  const post = await postService.createPost(authorId, postData);

  return res.status(201).json({
    success: true,
    message: 'Post created successfully',
    data: post,
  });
}

export async function getPosts(req, res) {
  const authorQuery = req.query.author;
  const page = req.query.page === undefined ? 1 : Number(req.query.page);
  const limit = req.query.limit === undefined ? 10 : Number(req.query.limit);

  if (
    !Number.isInteger(page) ||
    page < 1 ||
    !Number.isInteger(limit) ||
    limit < 1
  ) {
    throw new ApiError(400, 'Page and limit must be positive integers');
  }

  const rawUserId = req.user?.sub;
  const currentUserId = rawUserId ? Number(rawUserId) : null;

  let authorId = null;

  if (authorQuery?.toLowerCase() === 'me') {
    if (!Number.isInteger(currentUserId) || currentUserId <= 0) {
      throw new ApiError(401, 'You must be logged in to view your own posts');
    }

    authorId = currentUserId;
  } else if (authorQuery !== undefined) {
    authorId = Number(authorQuery);

    if (!Number.isInteger(authorId) || authorId <= 0) {
      throw new ApiError(400, 'Author ID must be a positive integer');
    }
  }

  const { posts, pagination } = await postService.getPosts(
    authorId,
    page,
    limit,
  );

  return res.status(200).json({
    success: true,
    data: posts,
    pagination,
  });
}

export async function getPostById(req, res) {
  const postId = Number(req.params.postId);

  if (!Number.isInteger(postId) || postId <= 0) {
    throw new ApiError(400, 'Post ID must be a positive integer');
  }

  const post = await postService.getPostById(postId);

  if (!post) {
    throw new ApiError(404, 'Post not found');
  }

  return res.status(200).json({
    success: true,
    data: post,
  });
}

export async function updatePost(req, res) {
  const newPostData = matchedData(req);
  const postId = Number(req.params.postId);

  if (!Number.isInteger(postId) || postId <= 0) {
    throw new ApiError(400, 'Post ID must be a positive integer');
  }

  const actor = {
    userId: Number(req.user.sub),
    role: req.user.role,
  };

  const post = await postService.updatePost(postId, actor, newPostData);

  return res.status(200).json({
    success: true,
    message: 'Post updated successfully',
    data: post,
  });
}

export async function deletePost(req, res) {
  const postId = Number(req.params.postId);

  if (!Number.isInteger(postId) || postId <= 0) {
    throw new ApiError(400, 'Post ID must be a positive integer');
  }

  const actor = {
    userId: Number(req.user.sub),
    role: req.user.role,
  };

  await postService.deletePost(postId, actor);

  return res.status(200).json({
    success: true,
    message: 'Post deleted successfully',
  });
}
