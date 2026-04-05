// src/models/Log.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface ILog extends Document {
  type: 'login' | 'ad_created' | 'ad_deleted' | 'code_used' | 'suspicious' | 'access_denied';
  userId?: mongoose.Types.ObjectId;
  ipAddress: string;
  deviceFingerprint: string;
  details: any;
  createdAt: Date;
}

const LogSchema = new Schema<ILog>(
  {
    type: {
      type: String,
      enum: ['login', 'ad_created', 'ad_deleted', 'code_used', 'suspicious', 'access_denied'],
      required: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    ipAddress: {
      type: String,
      required: true,
    },
    deviceFingerprint: {
      type: String,
      required: true,
    },
    details: {
      type: Schema.Types.Mixed,
    },
  },
  { timestamps: true }
);

LogSchema.index({ type: 1, createdAt: -1 });
LogSchema.index({ userId: 1 });

export default mongoose.model<ILog>('Log', LogSchema);
