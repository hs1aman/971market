// src/routes/auth.ts
import { Router } from 'express';
import { loginOrRegister, getCurrentUser } from '../controllers/authController';
import { verifyToken } from '../middleware/auth';
import { loginLimiter } from '../middleware/rateLimit';

const router = Router();

router.post('/login', loginLimiter, loginOrRegister);
router.get('/me', verifyToken, getCurrentUser);

export default router;
