import { matchedData } from 'express-validator';
import * as authService from '../services/auth.service.js';

export async function register(req, res) {
  const registerData = matchedData(req);

  const user = await authService.registerUser(registerData);

  return res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: user,
  });
}

export async function login(req, res) {
  const loginData = matchedData(req);

  const result = await authService.loginUser(loginData);

  return res.status(200).json({
    success: true,
    message: 'Login successfully',
    data: result,
  });
}

export async function getMe(req, res) {
  const user = await authService.getCurrentUser(req.user.sub);

  return res.status(200).json({
    success: true,
    data: user,
  });
}
