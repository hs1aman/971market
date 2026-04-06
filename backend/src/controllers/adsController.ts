// src/controllers/adsController.ts
import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Ad from '../models/Ad';
import User from '../models/User';
import { DeviceValidator } from '../utils/deviceValidator';
import { PhoneValidator } from '../utils/phoneValidator';
import multer from 'multer';
import sharp from 'sharp';
import path from 'path';
import fs from 'fs';

const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only images allowed'));
    }
  },
});

export const uploadImages = async (req: Request, res: Response) => {
  try {
    const files = req.files as Express.Multer.File[];
    const uploadedUrls: string[] = [];

    for (const file of files) {
      const outputPath = path.join('uploads', `compressed-${Date.now()}-${file.filename}.jpg`);
      
      await sharp(file.path)
        .resize(800, 600, { fit: 'inside' })
        .jpeg({ quality: 80 })
        .toFile(outputPath);

      // For now, use local path. In production, upload to Cloudflare R2
      const imageUrl = `${req.protocol}://${req.get('host')}/${outputPath}`;
      uploadedUrls.push(imageUrl);

      // Clean up original file
      fs.unlinkSync(file.path);
    }

    res.json({ urls: uploadedUrls });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Failed to upload images' });
  }
};

export const createAd = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;
    const { title, description, category, price, priceOnRequest, location, phone, contactMethod, images } =
      req.body;
    const ipAddress = req.ip || req.socket.remoteAddress || '';

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    // Validate inputs
    if (!title || !description || !location || !phone) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (!PhoneValidator.validate(phone)) {
      return res.status(400).json({ error: 'Invalid phone number' });
    }

    // Check ad limit
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Check if user has unlimited ads for today
    const hasUnlimitedAds = user.unlimitedAdsUntil && user.unlimitedAdsUntil > new Date();

    if (!hasUnlimitedAds) {
      // Check daily limit for free users
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      const adsToday = await Ad.countDocuments({
        userId,
        createdAt: { $gte: today, $lt: tomorrow },
      });

      if (adsToday >= 1) { // 1 ad per day for free users
        return res.status(400).json({ error: 'Daily ad limit reached. Use a code for unlimited ads.' });
      }
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayAds = await Ad.countDocuments({
      userId,
      createdAt: { $gte: today },
    });

    // Check if user has access code or exceeded limit
    const hasAccessCode = user.accessCodeUsed && user.accessCodeExpiresAt && user.accessCodeExpiresAt > new Date();

    if (!hasAccessCode && todayAds >= 1) {
      return res
        .status(403)
        .json({ error: 'Daily ad limit reached. Use an access code for unlimited ads.' });
    }

    // Create ad
    const ad = await Ad.create({
      title,
      description,
      category,
      price: priceOnRequest ? undefined : price,
      priceOnRequest,
      location,
      phone,
      contactMethod,
      images: images || [],
      userId,
    });

    // Log activity
    await DeviceValidator.logActivity('ad_created', userId, ipAddress, user.deviceFingerprint, {
      adId: ad._id,
    });

    res.status(201).json({
      success: true,
      message: 'Ad created successfully',
      ad,
    });
  } catch (error) {
    console.error('Create ad error:', error);
    res.status(500).json({ error: 'Failed to create ad' });
  }
};

export const getAllAds = async (req: Request, res: Response) => {
  try {
    const { page = 1, limit = 20, category, location, minPrice, maxPrice, search, sortBy } = req.query;
    const skip = ((parseInt(page as string) || 1) - 1) * parseInt(limit as string);

    const filter: any = { isApproved: true, isActive: true };

    if (category) {
      filter.category = category;
    }
    if (location) {
      filter.location = { $regex: location, $options: 'i' };
    }
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
      ];
    }
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseInt(minPrice as string);
      if (maxPrice) filter.price.$lte = parseInt(maxPrice as string);
    }

    const sortOptions: any = { isFeatured: -1, createdAt: -1 };
    switch (sortBy as string) {
      case 'priceLow':
        sortOptions.price = 1;
        break;
      case 'priceHigh':
        sortOptions.price = -1;
        break;
      case 'rating':
        sortOptions.rating = -1;
        break;
      case 'newest':
        sortOptions.createdAt = -1;
        break;
      default:
        sortOptions.createdAt = -1;
    }

    const ads = await Ad.find(filter)
      .populate('userId', 'phone isVerified isAdmin')
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit as string));

    const total = await Ad.countDocuments(filter);

    res.json({
      ads,
      pagination: {
        total,
        page: parseInt(page as string) || 1,
        limit: parseInt(limit as string),
        pages: Math.ceil(total / parseInt(limit as string)),
      },
    });
  } catch (error) {
    console.error('Get ads error:', error);
    res.status(500).json({ error: 'Failed to get ads' });
  }
};

export const rateAd = async (req: Request, res: Response) => {
  try {
    const { adId } = req.params;
    const { rating } = req.body;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    const ad = await Ad.findById(adId);
    if (!ad) {
      return res.status(404).json({ error: 'Ad not found' });
    }

    // Calculate new rating
    const newRatingCount = ad.ratingCount + 1;
    const newRating = ((ad.rating * ad.ratingCount) + rating) / newRatingCount;

    ad.rating = Math.round(newRating * 10) / 10; // Round to 1 decimal
    ad.ratingCount = newRatingCount;
    await ad.save();

    res.json({
      success: true,
      rating: ad.rating,
      ratingCount: ad.ratingCount,
    });
  } catch (error) {
    console.error('Rate ad error:', error);
    res.status(500).json({ error: 'Failed to rate ad' });
  }
};

export const addToFavorites = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;
    const { adId } = req.params;

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const ad = await Ad.findById(adId);
    if (!ad) {
      return res.status(404).json({ error: 'Ad not found' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (user.favoriteAds.some((favId) => favId.toString() === adId)) {
      return res.status(400).json({ error: 'Ad already in favorites' });
    }

    user.favoriteAds.push(new mongoose.Types.ObjectId(adId));
    await user.save();

    res.json({ success: true, message: 'Added to favorites' });
  } catch (error) {
    console.error('Add to favorites error:', error);
    res.status(500).json({ error: 'Failed to add to favorites' });
  }
};

export const removeFromFavorites = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;
    const { adId } = req.params;

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    user.favoriteAds = user.favoriteAds.filter(id => id.toString() !== adId);
    await user.save();

    res.json({ success: true, message: 'Removed from favorites' });
  } catch (error) {
    console.error('Remove from favorites error:', error);
    res.status(500).json({ error: 'Failed to remove from favorites' });
  }
};

export const getFavoriteAds = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const user = await User.findById(userId).populate('favoriteAds');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ favoriteAds: user.favoriteAds });
  } catch (error) {
    console.error('Get favorites error:', error);
    res.status(500).json({ error: 'Failed to get favorites' });
  }
};

export const getUserAds = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const ads = await Ad.find({ userId }).sort({ createdAt: -1 });

    res.json({ ads });
  } catch (error) {
    console.error('Get user ads error:', error);
    res.status(500).json({ error: 'Failed to get user ads' });
  }
};

export const getAdById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const ad = await Ad.findById(id);

    if (!ad) {
      return res.status(404).json({ error: 'Ad not found' });
    }

    // Increment view count
    ad.viewCount += 1;
    await ad.save();

    res.json(ad);
  } catch (error) {
    console.error('Get ad error:', error);
    res.status(500).json({ error: 'Failed to get ad' });
  }
};

export const updateAd = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.userId;
    const { title, description, price, priceOnRequest, location, phone, contactMethod, images } =
      req.body;

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const ad = await Ad.findById(id);

    if (!ad) {
      return res.status(404).json({ error: 'Ad not found' });
    }

    if (ad.userId.toString() !== userId) {
      return res.status(403).json({ error: 'Not authorized to update this ad' });
    }

    // Update fields
    if (title) ad.title = title;
    if (description) ad.description = description;
    if (location) ad.location = location;
    if (phone) ad.phone = phone;
    if (contactMethod) ad.contactMethod = contactMethod;
    if (images) ad.images = images;
    if (priceOnRequest !== undefined) {
      ad.priceOnRequest = priceOnRequest;
      if (!priceOnRequest) ad.price = price;
    }

    await ad.save();

    res.json({
      success: true,
      message: 'Ad updated successfully',
      ad,
    });
  } catch (error) {
    console.error('Update ad error:', error);
    res.status(500).json({ error: 'Failed to update ad' });
  }
};

export const deleteAd = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.userId;
    const ipAddress = req.ip || req.socket.remoteAddress || '';

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const ad = await Ad.findById(id);

    if (!ad) {
      return res.status(404).json({ error: 'Ad not found' });
    }

    // Check if user is admin or ad owner
    const user = await User.findById(userId);
    if (!user) {
      return res.status(401).json({ error: 'User not found' });
    }

    if (!user.isAdmin && ad.userId.toString() !== userId) {
      return res.status(403).json({ error: 'Not authorized to delete this ad' });
    }

    await Ad.deleteOne({ _id: id });

    if (user) {
      await DeviceValidator.logActivity('ad_deleted', userId, ipAddress, user.deviceFingerprint, {
        adId: id,
      });
    }

    res.json({
      success: true,
      message: 'Ad deleted successfully',
    });
  } catch (error) {
    console.error('Delete ad error:', error);
    res.status(500).json({ error: 'Failed to delete ad' });
  }
};
export const toggleFeaturedAd = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    // Check if user is admin
    const user = await User.findById(userId);
    if (!user || !user.isAdmin) {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const ad = await Ad.findById(id);

    if (!ad) {
      return res.status(404).json({ error: 'Ad not found' });
    }

    // Toggle featured status
    ad.isFeatured = !ad.isFeatured;
    await ad.save();

    res.json({
      success: true,
      message: ad.isFeatured ? 'Ad marked as featured' : 'Ad unmarked as featured',
      isFeatured: ad.isFeatured
    });
  } catch (error) {
    console.error('Toggle featured error:', error);
    res.status(500).json({ error: 'Failed to toggle featured status' });
  }
};

export const reportAd = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.userId;
    const ipAddress = req.ip || req.socket.remoteAddress || '';

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const ad = await Ad.findById(id);
    if (!ad) {
      return res.status(404).json({ error: 'Ad not found' });
    }

    const user = await User.findById(userId);
    await DeviceValidator.logActivity(
      'suspicious',
      userId,
      ipAddress,
      user?.deviceFingerprint || '',
      { adId: id, reason: 'reported by user' }
    );

    res.json({
      success: true,
      message: 'تم التبليغ عن الإعلان وسيتم مراجعته'
    });
  } catch (error) {
    console.error('Report ad error:', error);
    res.status(500).json({ error: 'Failed to report ad' });
  }
};

export const approveAd = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    // Check if user is admin
    const user = await User.findById(userId);
    if (!user || !user.isAdmin) {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const ad = await Ad.findById(id);

    if (!ad) {
      return res.status(404).json({ error: 'Ad not found' });
    }

    ad.isApproved = true;
    await ad.save();

    res.json({
      success: true,
      message: 'Ad approved successfully'
    });
  } catch (error) {
    console.error('Approve ad error:', error);
    res.status(500).json({ error: 'Failed to approve ad' });
  }
};