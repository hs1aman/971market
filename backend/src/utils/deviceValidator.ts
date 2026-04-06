// src/utils/deviceValidator.ts
import Device from '../models/Device';
import Log from '../models/Log';

const MAX_ACCOUNTS_PER_DEVICE = 3;

export class DeviceValidator {
  static async checkDeviceSafety(
    fingerprint: string,
    ipAddress: string,
    userAgent: string
  ): Promise<{ safe: boolean; reason?: string }> {
    try {
      const device = await Device.findOne({ fingerprint });

      if (device) {
        if (device.isBlocked) {
          return { safe: false, reason: 'Device is blocked' };
        }

        if (device.accountCount >= MAX_ACCOUNTS_PER_DEVICE) {
          return {
            safe: false,
            reason: `Too many accounts on this device (max: ${MAX_ACCOUNTS_PER_DEVICE})`,
          };
        }
      }

      return { safe: true };
    } catch (error) {
      console.error('Device validation error:', error);
      return { safe: true }; // Allow if check fails
    }
  }

  static async registerDevice(
    fingerprint: string,
    ipAddress: string,
    userAgent: string
  ): Promise<void> {
    try {
      const device = await Device.findOne({ fingerprint });

      if (device) {
        device.accountCount += 1;
        await device.save();
      } else {
        await Device.create({
          fingerprint,
          ipAddress,
          userAgent,
          accountCount: 1,
        });
      }
    } catch (error) {
      console.error('Device registration error:', error);
    }
  }

  static async logActivity(
    type: 'login' | 'ad_created' | 'ad_deleted' | 'code_used' | 'suspicious' | 'access_denied' | 'admin_created',
    userId: string | undefined,
    ipAddress: string,
    deviceFingerprint: string,
    details?: any
  ): Promise<void> {
    try {
      await Log.create({
        type,
        userId,
        ipAddress,
        deviceFingerprint,
        details,
      });
    } catch (error) {
      console.error('Log creation error:', error);
    }
  }
}
