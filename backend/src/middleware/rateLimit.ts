// src/middleware/rateLimit.ts
import rateLimit from 'express-rate-limit';
import RedisStore from 'rate-limit-redis';
import redis from 'redis';

// In-memory store for rate limiting (use Redis in production)
const createLimiter = (
  windowMs: number,
  max: number,
  message: string
) => {
  return rateLimit({
    windowMs,
    max,
    message,
    standardHeaders: true,
    legacyHeaders: false,
    skip: (req, res) => process.env.NODE_ENV === 'test',
  });
};

// Rate limiters
export const loginLimiter = createLimiter(
  15 * 60 * 1000, // 15 minutes
  5, // 5 requests
  'Too many login attempts, please try again later'
);

export const adCreationLimiter = createLimiter(
  60 * 60 * 1000, // 1 hour
  10, // 10 requests
  'Too many ad creation requests, please try again later'
);

export const apiLimiter = createLimiter(
  60 * 1000, // 1 minute
  100, // 100 requests
  'Too many requests, please try again later'
);

export const codeLimiter = createLimiter(
  15 * 60 * 1000, // 15 minutes
  3, // 3 requests
  'Too many code verification attempts, please try again later'
);
