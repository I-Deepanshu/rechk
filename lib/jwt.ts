// lib/jwt.ts

import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.NEXTAUTH_SECRET!;

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET not set in environment variables');
}

export interface JwtPayload {
  id: string;
  email: string;
  role?: string;
}

/**
 * Sign JWT token with user payload.
 */
export function signJwt(payload: any, expiresIn: any = '7d'): any {
  return jwt.sign(payload, JWT_SECRET, { expiresIn });
}

/**
 * Verify JWT token and return the decoded payload.
 */
export function verifyJwt<T = JwtPayload>(token: string): T | null {
  try {
    return jwt.verify(token, JWT_SECRET) as T;
  } catch (err) {
    return null;
  }
}
