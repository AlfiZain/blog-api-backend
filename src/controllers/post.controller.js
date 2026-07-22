import { matchedData } from 'express-validator';
import * as postService from '../services/post.service.js';
import { ApiError } from '../utils/ApiError.js';

function getActor(req) {
  const rawUserId = req.user?.sub;
  const userId = rawUserId ? Number(rawUserId) : null;
  return {
    userId: Number.isInteger(userId) && userId > 0 ? userId : null,
    role: req.user?.role,
  };
}

export async function createPost(req, res) {
  const postData = matchedData(req);
  const actor = getActor(req);

  if (!actor.userId) {
    throw new ApiError(401, 'Unauthorized');
  }

  const post = await postService.createPost(actor.userId, postData);

  return res.status(201).json({
    success: true,
    message: 'Post created successfully',
    data: post,
  });
}

export async function getPosts(req, res) {
  const { page = 1, limit = 10, author: authorQuery } = matchedData(req);
  const actor = getActor(req);

  let authorId = null;
  if (authorQuery?.toLowerCase() === 'me') {
    if (!actor.userId) {
      throw new ApiError(401, 'You must be logged in to view your own posts');
    }
    authorId = actor.userId;
  } else if (authorQuery !== undefined) {
    authorId = Number(authorQuery);
  }

  const { posts, pagination } = await postService.getPosts(
    authorId,
    actor,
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
  const { postId } = matchedData(req);
  const actor = getActor(req);

  const post = await postService.getPostById(postId, actor);

  return res.status(200).json({
    success: true,
    data: post,
  });
}

export async function updatePost(req, res) {
  const { postId, ...newPostData } = matchedData(req);
  const actor = getActor(req);

  const post = await postService.updatePost(postId, actor, newPostData);

  return res.status(200).json({
    success: true,
    message: 'Post updated successfully',
    data: post,
  });
}

export async function deletePost(req, res) {
  const { postId } = matchedData(req);
  const actor = getActor(req);

  await postService.deletePost(postId, actor);

  return res.status(200).json({
    success: true,
    message: 'Post deleted successfully',
  });
}

export async function publishPost(req, res) {
  const { postId } = matchedData(req);
  const actor = getActor(req);

  const post = await postService.publishPost(postId, actor);

  return res.status(200).json({
    success: true,
    message: 'Post published successfully',
    data: post,
  });
}

export async function unpublishPost(req, res) {
  const { postId } = matchedData(req);
  const actor = getActor(req);

  const post = await postService.unpublishPost(postId, actor);

  return res.status(200).json({
    success: true,
    message: 'Post unpublished successfully',
    data: post,
  });
}
