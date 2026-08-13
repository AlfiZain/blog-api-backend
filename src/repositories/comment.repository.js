import { prisma } from '../lib/prisma.js';

export function create(commentData) {
  return prisma.comment.create({
    data: commentData,
  });
}

export async function findAll(skip, take) {
  const [comments, total] = await prisma.$transaction([
    prisma.comment.findMany({
      include: {
        user: {
          select: {
            username: true,
          },
        },
        post: {
          select: {
            title: true,
          },
        },
      },
      skip,
      take,
      orderBy: {
        createdAt: 'desc',
      },
    }),
    prisma.comment.count(),
  ]);

  return { comments, total };
}

export async function findByPostId(postId, skip, take) {
  const [comments, total] = await prisma.$transaction([
    prisma.comment.findMany({
      where: { postId },
      include: {
        user: {
          select: {
            id: true,
            username: true,
          },
        },
      },
      skip,
      take,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.comment.count({ where: { postId } }),
  ]);

  return { comments, total };
}

export function findByCommentId(commentId) {
  return prisma.comment.findUnique({
    where: {
      id: commentId,
    },
    include: {
      user: {
        select: {
          id: true,
          username: true,
        },
      },
    },
  });
}

export function update(commentId, commentData) {
  return prisma.comment.update({
    where: {
      id: commentId,
    },
    data: commentData,
  });
}

export function destroy(commentId) {
  return prisma.comment.delete({
    where: {
      id: commentId,
    },
  });
}
