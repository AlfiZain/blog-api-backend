import jwt from 'jsonwebtoken';
import env from '../configs/env.js';

export function generateAccessToken(payload) {
  return jwt.sign(payload, env.jwtsecret, { expiresIn: env.jwtexpiresin });
}

export function verifyAccessToken(token) {
  return jwt.verify(token, env.jwtsecret);
}
