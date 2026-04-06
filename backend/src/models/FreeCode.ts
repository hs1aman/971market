// src/models/FreeCode.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface IFreeCode extends Document {
  code: string;
  isUsed: boolean;
  usedBy?: mongoose.Types.ObjectId;
  usedAt?: Date;
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const FreeCodeSchema = new Schema<IFreeCode>(
  {
    code: {
      type: String,
      required: true,
      unique: true,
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
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IFreeCode>('FreeCode', FreeCodeSchema);