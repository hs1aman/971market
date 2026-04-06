// src/utils/auth.ts
import jwt, { SignOptions, Secret } from 'jsonwebtoken';

export const generateToken = (userId: string, phone: string): string => {
  const secret: Secret = process.env.JWT_SECRET || 'secret';
  const expiresIn = process.env.JWT_EXPIRY || '7d';
  const options: SignOptions = {
    expiresIn: expiresIn as any,
  };

  return jwt.sign({ userId, phone }, secret, options);
};

export const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const generateAccessCode = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 12; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};
