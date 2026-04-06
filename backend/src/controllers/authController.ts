// src/controllers/authController.ts
import { Request, Response } from 'express';
import User from '../models/User';
import { generateToken, generateOTP } from '../utils/auth';
import { PhoneValidator } from '../utils/phoneValidator';
import { DeviceValidator } from '../utils/deviceValidator';

export const loginOrRegister = async (req: Request, res: Response) => {
  try {
    const { phone, deviceFingerprint } = req.body;
    const ipAddress = req.ip || req.socket.remoteAddress || '';

    // Validate phone
    if (!PhoneValidator.validate(phone)) {
      return res.status(400).json({ error: 'Invalid phone number format' });
    }

    // Check device safety
    const deviceCheck = await DeviceValidator.checkDeviceSafety(
      deviceFingerprint,
      ipAddress,
      req.get('user-agent') || ''
    );

    if (!deviceCheck.safe) {
      await DeviceValidator.logActivity(
        'access_denied',
        undefined,
        ipAddress,
        deviceFingerprint,
        { reason: deviceCheck.reason }
      );
      return res.status(403).json({ error: deviceCheck.reason });
    }

    // Check or create user
    let user = await User.findOne({ phone });

    if (!user) {
      user = await User.create({
        phone,
        deviceFingerprint,
        ipAddress,
      });

      // Register device
      await DeviceValidator.registerDevice(
        deviceFingerprint,
        ipAddress,
        req.get('user-agent') || ''
      );
    } else {
      // Update existing user
      user.ipAddress = ipAddress;
      user.isVerified = true;
      await user.save();
    }

    // Log login
    await DeviceValidator.logActivity(
      'login',
      user._id.toString(),
      ipAddress,
      deviceFingerprint
    );

    // Generate token
    const token = generateToken(user._id.toString(), user.phone);

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        phone: user.phone,
        accessCodeUsed: user.accessCodeUsed,
        isAdmin: user.isAdmin,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
};

export const getCurrentUser = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      id: user._id,
      phone: user.phone,
      isAdmin: user.isAdmin,
      isVerified: user.isVerified,
      accessCodeUsed: user.accessCodeUsed,
      accessCodeExpiresAt: user.accessCodeExpiresAt,
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Failed to get user' });
  }
};

export const createAdmin = async (req: Request, res: Response) => {
  try {
    const { phone, deviceFingerprint } = req.body;
    const ipAddress = req.ip || req.socket.remoteAddress || '';

    // Validate phone
    if (!PhoneValidator.validate(phone)) {
      return res.status(400).json({ error: 'Invalid phone number format' });
    }

    // Check if user exists
    let user = await User.findOne({ phone });

    if (!user) {
      user = await User.create({
        phone,
        deviceFingerprint,
        ipAddress,
        isAdmin: true,
        isVerified: true,
      });

      // Register device
      await DeviceValidator.registerDevice(
        deviceFingerprint,
        ipAddress,
        req.get('user-agent') || ''
      );
    } else {
      // Make existing user admin
      user.isAdmin = true;
      await user.save();
    }

    // Generate token
    const token = generateToken(user._id.toString(), user.phone);

    // Log activity
    await DeviceValidator.logActivity(
      'admin_created',
      user._id.toString(),
      ipAddress,
      deviceFingerprint,
      { admin: true }
    );

    res.json({
      token,
      user: {
        id: user._id,
        phone: user.phone,
        isAdmin: user.isAdmin,
        isVerified: user.isVerified,
      },
      message: 'Admin account created successfully'
    });
  } catch (error) {
    console.error('Create admin error:', error);
    res.status(500).json({ error: 'Failed to create admin' });
  }
};
