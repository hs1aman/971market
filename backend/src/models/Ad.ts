// src/models/Ad.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface IAd extends Document {
  title: string;
  description: string;
  category?: string;
  price?: number;
  priceOnRequest: boolean;
  location: string;
  phone: string;
  contactMethod: 'call' | 'whatsapp' | 'both';
  images: string[];
  userId: mongoose.Types.ObjectId;
  isApproved: boolean;
  isActive: boolean;
  isFeatured: boolean;
  rating: number;
  ratingCount: number;
  viewCount: number;
  createdAt: Date;
  updatedAt: Date;
  expiresAt?: Date;
}

const AdSchema = new Schema<IAd>(
  {
    title: {
      type: String,
      required: true,
      maxlength: 200,
    },
    description: {
      type: String,
      required: true,
      maxlength: 5000,
    },
    category: {
      type: String,
      enum: ['سيارات', 'عقارات', 'إلكترونيات', 'ملابس', 'خدمات'],
    },
    price: {
      type: Number,
    },
    priceOnRequest: {
      type: Boolean,
      default: false,
    },
    location: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
      match: /^\+971\d{9}$/,
    },
    contactMethod: {
      type: String,
      enum: ['call', 'whatsapp', 'both'],
      default: 'both',
    },
    images: {
      type: [String],
      maxlength: 4,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    isApproved: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    ratingCount: {
      type: Number,
      default: 0,
    },
    viewCount: {
      type: Number,
      default: 0,
    },
    expiresAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

AdSchema.index({ userId: 1 });
AdSchema.index({ isApproved: 1, isActive: 1 });
AdSchema.index({ createdAt: -1 });

export default mongoose.model<IAd>('Ad', AdSchema);
