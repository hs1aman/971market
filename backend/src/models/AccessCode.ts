// src/models/AccessCode.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface IAccessCode extends Document {
  code: string;
  isUsed: boolean;
  usedBy?: mongoose.Types.ObjectId;
  usedAt?: Date;
  expiresAt: Date;
  deviceFingerprint?: string;
  createdAt: Date;
  updatedAt: Date;
}

const AccessCodeSchema = new Schema<IAccessCode>(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      match: /^[A-Z0-9]{10,}$/,
    },
    isUsed: {
      type: Boolean,
      default: false,
    },
    usedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    usedAt: {
      type: Date,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    deviceFingerprint: {
      type: String,
    },
  },
  { timestamps: true }
);

AccessCodeSchema.index({ code: 1 });
AccessCodeSchema.index({ isUsed: 1 });
AccessCodeSchema.index({ expiresAt: 1 });

export default mongoose.model<IAccessCode>('AccessCode', AccessCodeSchema);
