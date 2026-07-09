import { verifyAccessToken } from '../lib/jwt.js';
import { ApiError } from '../utils/ApiError.js';

export function authenticateUser(req, res, next) {
  const authorization = req.headers.authorization;

  if (!authorization)
    throw new ApiError(401, 'Unauthorized: No token provided');

  const [schema, token] = authorization.split(' ');

  if (schema !== 'Bearer' || !token)
    throw new ApiError(401, 'Unauthorized: Invalid token format');

  try {
    const payload = verifyAccessToken(token);
    req.user = payload;

    next();
  } catch (error) {
    return next(new ApiError(401, 'Invalid or expired token'));
  }
}

export function authorizeRoles(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      throw new ApiError(401, 'Authentication required');
    }

    // admin has all permissions
    if (req.user.role === 'ADMIN') {
      return next();
    }

    if (!roles.includes(req.user.role)) {
      throw new ApiError(403, 'Forbidden');
    }

    next();
  };
}
