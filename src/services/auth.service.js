import bcrypt from 'bcrypt';
import * as userRepository from '../repositories/user.repository.js';
import { ApiError } from '../utils/ApiError.js';
import { generateAccessToken } from '../lib/jwt.js';

export async function registerUser(userData) {
  const { username, email, password, role } = userData;

  const existingUser = await userRepository.findByEmail(email);

  if (existingUser) {
    throw new ApiError(409, 'Email is already used');
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await userRepository.create({
    username,
    email,
    password: hashedPassword,
    role,
  });

  return {
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role,
  };
}

export async function loginUser(credentials) {
  const { email, password } = credentials;

  const user = await userRepository.findByEmail(email);

  if (!user) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const isPasswordMatch = await bcrypt.compare(password, user.password);

  if (!isPasswordMatch) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const token = generateAccessToken({
    sub: user.id,
    role: user.role,
  });

  return {
    token,
  };
}

export async function getCurrentUser(userId) {
  const user = await userRepository.findById(userId);

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  return {
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role,
  };
}
