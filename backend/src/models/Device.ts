// src/models/Device.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface IDevice extends Document {
  fingerprint: string;
  ipAddress: string;
  userAgent: string;
  accountCount: number;
  isBlocked: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const DeviceSchema = new Schema<IDevice>(
  {
    fingerprint: {
      type: String,
      required: true,
      unique: true,
    },
    ipAddress: {
      type: String,
      required: true,
    },
    userAgent: {
      type: String,
      required: true,
    },
    accountCount: {
      type: Number,
      default: 1,
    },
    isBlocked: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

DeviceSchema.index({ fingerprint: 1 });
DeviceSchema.index({ ipAddress: 1 });

export default mongoose.model<IDevice>('Device', DeviceSchema);
