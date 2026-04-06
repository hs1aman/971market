// src/scripts/generateFreeCodes.ts
import mongoose from 'mongoose';
import FreeCode from '../models/FreeCode';
import { connectDatabase } from '../config/database';

async function generateFreeCodes() {
  try {
    await connectDatabase();
    
    const codes = [];
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(23, 59, 59, 999);

    for (let i = 1; i <= 100; i++) {
      const code = `FREE${String(i).padStart(3, '0')}`;
      codes.push({
        code,
        expiresAt: tomorrow,
      });
    }

    await FreeCode.insertMany(codes);
    console.log('Generated 100 free codes successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error generating codes:', error);
    process.exit(1);
  }
}

generateFreeCodes();