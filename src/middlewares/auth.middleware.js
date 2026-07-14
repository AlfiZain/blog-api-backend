import { verifyAccessToken } from '../lib/jwt.js';
import { ApiError } from '../utils/ApiError.js';

function extractUserFromToken(authorizationHeader) {
  if (!authorizationHeader) return null;

  const [schema, token] = authorizationHeader.split(' ');
  if (schema !== 'Bearer' || !token) return null;

  try {
    return verifyAccessToken(token);
  } catch {
    return null;
  }
}

export function authenticateUser(req, res, next) {
  const payload = extractUserFromToken(req.headers.authorization);

  if (!payload) {
    return next(new ApiError(401, 'Unauthorized: Invalid or missing token'));
  }

  req.user = payload;
  next();
}

export function authenticateOptional(req, res, next) {
  req.user = extractUserFromToken(req.headers.authorization);
  next();
}

export function authorizeRoles(...roles) {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return next(new ApiError(401, 'Authentication required'));
    }

    const userRole = req.user.role.toUpperCase();
    const allowedRoles = roles.map((r) => r.toUpperCase());

    // Admin has all permission
    if (userRole === 'ADMIN') {
      return next();
    }

    if (!allowedRoles.includes(userRole)) {
      return next(new ApiError(403, 'Forbidden'));
    }

    next();
  };
}
