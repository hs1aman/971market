// src/controllers/accessCodeController.ts
import { Request, Response } from 'express';
import mongoose from 'mongoose';
import AccessCode from '../models/AccessCode';
import FreeCode from '../models/FreeCode';
import User from '../models/User';
import { DeviceValidator } from '../utils/deviceValidator';
import { generateAccessCode } from '../utils/auth';

export const useAccessCode = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;
    const { code, deviceFingerprint } = req.body;
    const ipAddress = req.ip || req.socket.remoteAddress || '';

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    if (!code || !deviceFingerprint) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Find the access code
    const accessCode = await AccessCode.findOne({ code: code.toUpperCase() });

    if (!accessCode) {
      await DeviceValidator.logActivity('access_denied', userId, ipAddress, deviceFingerprint, {
        reason: 'Invalid code',
      });
      return res.status(404).json({ error: 'Invalid access code' });
    }

    // Check if already used
    if (accessCode.isUsed) {
      await DeviceValidator.logActivity('access_denied', userId, ipAddress, deviceFingerprint, {
        reason: 'Code already used',
      });
      return res.status(400).json({ error: 'This code has already been used' });
    }

    // Check if expired
    if (accessCode.expiresAt < new Date()) {
      await DeviceValidator.logActivity('access_denied', userId, ipAddress, deviceFingerprint, {
        reason: 'Code expired',
      });
      return res.status(400).json({ error: 'This code has expired' });
    }

    // Check device lock
    if (accessCode.deviceFingerprint && accessCode.deviceFingerprint !== deviceFingerprint) {
      await DeviceValidator.logActivity('access_denied', userId, ipAddress, deviceFingerprint, {
        reason: 'Device mismatch',
      });
      return res.status(403).json({ error: 'This code cannot be used on this device' });
    }

    // Activate the code
    accessCode.isUsed = true;
    accessCode.usedBy = userId as any;
    accessCode.usedAt = new Date();
    accessCode.deviceFingerprint = deviceFingerprint;
    await accessCode.save();

    // Update user
    const user = await User.findById(userId);
    if (user) {
      const expiresAt = new Date();
      expiresAt.setHours(23, 59, 59, 999); // Expires at end of day

      user.accessCodeUsed = true;
      user.accessCodeExpiresAt = expiresAt;
      await user.save();
    }

    // Log activity
    await DeviceValidator.logActivity('code_used', userId, ipAddress, deviceFingerprint, {
      code: code.substring(0, 4) + '****',
    });

    res.json({
      success: true,
      message: 'Access code activated successfully',
      expiresAt: user?.accessCodeExpiresAt,
    });
  } catch (error) {
    console.error('Use access code error:', error);
    res.status(500).json({ error: 'Failed to use access code' });
  }
};

export const generateCodes = async (req: Request, res: Response) => {
  try {
    const { count = 100, expiresInDays = 30 } = req.body;

    // TODO: Add admin authentication check

    const codes = [];
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + expiresInDays);

    for (let i = 0; i < count; i++) {
      const code = generateAccessCode();
      codes.push({
        code,
        expiresAt,
      });
    }

    const createdCodes = await AccessCode.insertMany(codes);

    res.status(201).json({
      success: true,
      message: `${count} access codes generated`,
      codes: createdCodes.map((c) => ({
        code: c.code,
        expiresAt: c.expiresAt,
      })),
    });
  } catch (error) {
    console.error('Generate codes error:', error);
    res.status(500).json({ error: 'Failed to generate codes' });
  }
};

export const useFreeCode = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;
    const { code } = req.body;

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    if (!code) {
      return res.status(400).json({ error: 'Code is required' });
    }

    // Find the free code
    const freeCode = await FreeCode.findOne({ code: code.toUpperCase() });

    if (!freeCode) {
      return res.status(404).json({ error: 'Invalid free code' });
    }

    // Check if already used
    if (freeCode.isUsed) {
      return res.status(400).json({ error: 'This code has already been used' });
    }

    // Check if expired
    if (freeCode.expiresAt < new Date()) {
      return res.status(400).json({ error: 'This code has expired' });
    }

    // Mark as used
    freeCode.isUsed = true;
    freeCode.usedBy = new mongoose.Types.ObjectId(userId);
    freeCode.usedAt = new Date();
    await freeCode.save();

    // Update user to allow unlimited ads for today
    const user = await User.findById(userId);
    if (user) {
      user.unlimitedAdsUntil = new Date();
      user.unlimitedAdsUntil.setHours(23, 59, 59, 999);
      await user.save();
    }

    res.json({
      success: true,
      message: 'Free code activated successfully. You can post unlimited ads today!',
      expiresAt: user?.unlimitedAdsUntil,
    });
  } catch (error) {
    console.error('Use free code error:', error);
    res.status(500).json({ error: 'Failed to use free code' });
  }
};

export const getCodeStats = async (req: Request, res: Response) => {
  try {
    const total = await AccessCode.countDocuments();
    const used = await AccessCode.countDocuments({ isUsed: true });
    const unused = total - used;
    const expired = await AccessCode.countDocuments({
      expiresAt: { $lt: new Date() },
      isUsed: false,
    });

    res.json({
      total,
      used,
      unused,
      expired,
      usageRate: ((used / total) * 100).toFixed(2) + '%',
    });
  } catch (error) {
    console.error('Get code stats error:', error);
    res.status(500).json({ error: 'Failed to get code stats' });
  }
};
