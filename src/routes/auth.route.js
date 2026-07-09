import { Router } from 'express';
import * as authController from '../controllers/auth.controller.js';
import {
  loginValidation,
  registerValidation,
} from '../validators/auth.validator.js';
import { validate } from '../middlewares/validate.middleware.js';
import { authenticateUser } from '../middlewares/auth.middleware.js';

const authRouter = Router();

authRouter.post(
  '/register',
  registerValidation,
  validate,
  authController.register,
);
authRouter.post('/login', loginValidation, validate, authController.login);
authRouter.get('/me', authenticateUser, authController.getMe);

export default authRouter;
