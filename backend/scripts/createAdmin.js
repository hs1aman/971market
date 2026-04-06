// scripts/createAdmin.js
const mongoose = require('mongoose');
require('dotenv/config');

// User model (simplified for script)
const UserSchema = new mongoose.Schema({
  phone: { type: String, required: true, unique: true },
  deviceFingerprint: { type: String, required: true },
  ipAddress: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  isBlocked: { type: Boolean, default: false },
  isAdmin: { type: Boolean, default: false },
  accessCodeUsed: { type: Boolean, default: false },
  accessCodeExpiresAt: { type: Date },
  unlimitedAdsUntil: { type: Date },
  favoriteAds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Ad' }],
}, { timestamps: true });

const User = mongoose.model('User', UserSchema);

async function createAdmin() {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/971market');

    const adminPhone = '+971501234567'; // Change this to your desired admin phone
    const deviceFingerprint = 'admin-device-fingerprint';
    const ipAddress = '127.0.0.1';

    // Check if admin already exists
    let admin = await User.findOne({ phone: adminPhone });

    if (admin) {
      admin.isAdmin = true;
      await admin.save();
      console.log('✅ Admin privileges granted to existing user:', adminPhone);
    } else {
      admin = await User.create({
        phone: adminPhone,
        deviceFingerprint,
        ipAddress,
        isAdmin: true,
      });
      console.log('✅ New admin user created:', adminPhone);
    }

    console.log('🎉 Admin setup complete!');
    console.log('📱 Admin Phone:', adminPhone);
    console.log('🔑 Admin ID:', admin._id);

  } catch (error) {
    console.error('❌ Error creating admin:', error);
  } finally {
    await mongoose.disconnect();
  }
}

createAdmin();