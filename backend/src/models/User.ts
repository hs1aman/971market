// src/models/User.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  phone: string;
  deviceFingerprint: string;
  ipAddress: string;
  isActive: boolean;
  isBlocked: boolean;
  accessCodeUsed: boolean;
  accessCodeExpiresAt?: Date;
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
    accessCodeUsed: {
      type: Boolean,
      default: false,
    },
    accessCodeExpiresAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

UserSchema.index({ phone: 1 });
UserSchema.index({ deviceFingerprint: 1 });
UserSchema.index({ ipAddress: 1 });

export default mongoose.model<IUser>('User', UserSchema);
