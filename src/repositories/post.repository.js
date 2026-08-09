import { prisma } from '../lib/prisma.js';

export function create(postData) {
  return prisma.post.create({
    data: postData,
  });
}

export async function findAll(filters, skip, limit) {
  const [posts, total] = await prisma.$transaction([
    prisma.post.findMany({
      where: filters,
      include: {
        author: {
          select: {
            id: true,
            username: true,
          },
        },
        _count: {
          select: { comments: true },
        },
      },
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.post.count({
      where: filters,
    }),
  ]);

  return { posts, total };
}

export function findById(postId) {
  return prisma.post.findUnique({
    where: { id: postId },
    include: {
      author: {
        select: {
          id: true,
          username: true,
        },
      },
      _count: {
        select: { comments: true },
      },
    },
  });
}

export function update(postId, newPostData) {
  return prisma.post.update({
    where: {
      id: postId,
    },
    data: newPostData,
  });
}

export function destroy(postId) {
  return prisma.post.delete({
    where: {
      id: postId,
    },
  });
}

export function updateStatus(postId, status, publishedAt = null) {
  return prisma.post.update({
    where: {
      id: postId,
    },
    data: {
      status,
      publishedAt,
    },
  });
}
