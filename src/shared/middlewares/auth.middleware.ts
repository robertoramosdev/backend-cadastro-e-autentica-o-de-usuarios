import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { jwtConfig } from '@/config/jwt';

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'Token missing' });

  const [, token] = authHeader.split(' ');

  try {
    jwt.verify(token, jwtConfig.secret);
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid token' });
  }
}
