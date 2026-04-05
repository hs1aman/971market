// src/routes/ads.ts
import { Router } from 'express';
import {
  createAd,
  getAllAds,
  getUserAds,
  getAdById,
  updateAd,
  deleteAd,
} from '../controllers/adsController';
import { verifyToken, optionalAuth } from '../middleware/auth';
import { adCreationLimiter } from '../middleware/rateLimit';

const router = Router();

router.post('/', verifyToken, adCreationLimiter, createAd);
router.get('/', optionalAuth, getAllAds);
router.get('/user/my-ads', verifyToken, getUserAds);
router.get('/:id', optionalAuth, getAdById);
router.put('/:id', verifyToken, updateAd);
router.delete('/:id', verifyToken, deleteAd);

export default router;
