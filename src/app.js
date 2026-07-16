import express from 'express';
import cors from 'cors';
import { notFound } from './middlewares/notFound.js';
import { errorHandler } from './middlewares/errorHandler.js';
import authRouter from './routes/auth.route.js';
import postRouter from './routes/post.route.js';
import { commentRouter } from './routes/comment.route.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ message: 'success' }));

app.use('/api/auth', authRouter);
app.use('/api/posts', postRouter);
app.use('/api/comments', commentRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
