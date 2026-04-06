// src/models/User.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  phone: string;
  deviceFingerprint: string;
  ipAddress: string;
  isActive: boolean;
  isBlocked: boolean;
  isAdmin: boolean;
  isVerified: boolean;
  accessCodeUsed: boolean;
  accessCodeExpiresAt?: Date;
  unlimitedAdsUntil?: Date;
  favoriteAds: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    phone: {
      type: String,
      required: true,
      unique: true,
      match: /^\+971\d{9}$/,
    },
    deviceFingerprint: {
      type: String,
      required: true,
    },
    ipAddress: {
      type: String,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isBlocked: {
      type: Boolean,
      default: false,
    },
    isAdmin: {
      type: Boolean,
      default: false,
    },
    isVerified: {
      type: Boolean,
      default: true,
    },
    accessCodeUsed: {
      type: Boolean,
      default: false,
    },
    accessCodeExpiresAt: {
      type: Date,
    },
    unlimitedAdsUntil: {
      type: Date,
    },
    favoriteAds: [{
      type: Schema.Types.ObjectId,
      ref: 'Ad',
    }],
  },
  { timestamps: true }
);

UserSchema.index({ phone: 1 });
UserSchema.index({ deviceFingerprint: 1 });
UserSchema.index({ ipAddress: 1 });

export default mongoose.model<IUser>('User', UserSchema);
