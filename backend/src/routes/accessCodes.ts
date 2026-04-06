// src/routes/accessCodes.ts
import { Router } from 'express';
import { useAccessCode, generateCodes, getCodeStats, useFreeCode } from '../controllers/accessCodeController';
import { verifyToken } from '../middleware/auth';
import { codeLimiter } from '../middleware/rateLimit';

const router = Router();

router.post('/use', verifyToken, codeLimiter, useAccessCode);
router.post('/use-free', verifyToken, useFreeCode);
router.post('/generate', generateCodes); // TODO: Add admin auth
router.get('/stats', getCodeStats); // TODO: Add admin auth

export default router;
