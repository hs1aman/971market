// src/controllers/adsController.ts
import { Request, Response } from 'express';
import Ad from '../models/Ad';
import User from '../models/User';
import { DeviceValidator } from '../utils/deviceValidator';
import { PhoneValidator } from '../utils/phoneValidator';

export const createAd = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;
    const { title, description, price, priceOnRequest, location, phone, contactMethod, images } =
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
    const { page = 1, limit = 20 } = req.query;
    const skip = ((parseInt(page as string) || 1) - 1) * parseInt(limit as string);

    const ads = await Ad.find({ isApproved: true, isActive: true })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit as string));

    const total = await Ad.countDocuments({ isApproved: true, isActive: true });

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

    if (ad.userId.toString() !== userId) {
      return res.status(403).json({ error: 'Not authorized to delete this ad' });
    }

    await Ad.deleteOne({ _id: id });

    const user = await User.findById(userId);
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
