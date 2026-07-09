import bcrypt from 'bcrypt';
import { prisma } from '../src/lib/prisma.js';

async function main() {
  await prisma.$executeRawUnsafe(`
    TRUNCATE TABLE
        "User",
        "Post",
        "Comment"
    RESTART IDENTITY CASCADE;
    `);

  const email = 'admin@email.com';
  const hashedPassword = await bcrypt.hash('Password123#', 10);

  const user = await prisma.user.create({
    data: {
      username: 'Admin',
      email,
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  const post = await prisma.post.create({
    data: {
      title: 'Dummy Title',
      content: 'Dummy content',
      authorId: user.id,
      published: true,
    },
  });

  const comment = await prisma.comment.create({
    data: {
      content: 'Dummy comment',
      postId: post.id,
      userId: user.id,
    },
  });

  const result = await prisma.user.findUnique({
    where: {
      id: user.id,
    },
    include: {
      posts: {
        include: {
          comments: true,
        },
      },
    },
  });

  console.log(
    `Successfully seeded user: ${result.username} (${result.email}) with ${result.posts.length} dummy post(s).`,
  );
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
