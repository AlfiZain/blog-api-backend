import { prisma } from '../lib/prisma.js';

export function create(userData) {
  return prisma.user.create({
    data: userData,
  });
}

export function findByEmail(email) {
  return prisma.user.findUnique({
    where: {
      email,
    },
  });
}

export function findById(userId) {
  return prisma.user.findUnique({
    where: {
      id: userId,
    },
  });
}
