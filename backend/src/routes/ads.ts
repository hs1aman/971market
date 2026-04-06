// src/routes/ads.ts
import { Router } from 'express';
import multer from 'multer';
import {
  createAd,
  getAllAds,
  getUserAds,
  getAdById,
  updateAd,
  deleteAd,
  rateAd,
  uploadImages,
  addToFavorites,
  removeFromFavorites,
  getFavoriteAds,
  reportAd,
  toggleFeaturedAd,
  approveAd,
} from '../controllers/adsController';
import { verifyToken, optionalAuth } from '../middleware/auth';
import { adCreationLimiter } from '../middleware/rateLimit';

const router = Router();
const upload = multer({ dest: 'uploads/' });

router.post('/', verifyToken, adCreationLimiter, createAd);
router.post('/upload', verifyToken, upload.array('images', 4), uploadImages);
router.get('/', optionalAuth, getAllAds);
router.get('/user/my-ads', verifyToken, getUserAds);
router.get('/favorites/my', verifyToken, getFavoriteAds);
router.get('/:id', optionalAuth, getAdById);
router.put('/:id', verifyToken, updateAd);
router.delete('/:id', verifyToken, deleteAd);
router.post('/:adId/rate', verifyToken, rateAd);
router.post('/:adId/favorite', verifyToken, addToFavorites);
router.delete('/:adId/favorite', verifyToken, removeFromFavorites);
router.post('/:id/report', verifyToken, reportAd);
router.post('/:id/toggle-featured', verifyToken, toggleFeaturedAd);
router.post('/:id/approve', verifyToken, approveAd);

export default router;
