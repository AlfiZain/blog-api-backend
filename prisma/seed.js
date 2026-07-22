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

  const publishedPost = await prisma.post.create({
    data: {
      title: 'First Published Post',
      content: 'This is a dummy published content.',
      authorId: user.id,
      status: 'PUBLISHED',
      publishedAt: new Date(),
    },
  });

  const draftPost = await prisma.post.create({
    data: {
      title: 'First Draft Post',
      content: 'This is a dummy draft content.',
      authorId: user.id,
      status: 'DRAFT',
    },
  });

  const comment = await prisma.comment.create({
    data: {
      content: 'This is a dummy comment on the published post.',
      postId: publishedPost.id,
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

  console.log('Posts details:');
  result.posts.forEach((p) => {
    console.log(
      `- [${p.status}] "${p.title}" | Comments count: ${p.comments.length}`,
    );
  });
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
