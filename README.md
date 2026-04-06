# 971 Market - Classified Ads Platform for UAE

A professional, full-stack classified ads and services platform for the UAE with phone-based authentication, access codes, anti-fake protection, admin panel, and user dashboard.

## 🌟 Features

- **Phone-Based Authentication** - Simple login with +971 phone number, no password needed
- **Classified Ads System** - Create, edit, delete ads with images (max 4 per ad)
- **Access Codes** - Premium system for unlimited daily ad posting
- **Anti-Fake Protection** - Device fingerprinting, IP tracking, rate limiting
- **Services Section** - Professional service pages (Web Dev, AI, Android, Repairs, Home Services)
- **User Dashboard** - Manage personal ads and account settings
- **Admin Panel** - User management, ad moderation, code generation (TODO)
- **Responsive Design** - Mobile-first, works on all devices

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 + React + Tailwind CSS + TypeScript
- **Backend**: Node.js + Express + TypeScript
- **Database**: MongoDB + Mongoose
- **Authentication**: Phone OTP + JWT
- **Security**: Device fingerprinting, rate limiting, CORS
- **Deployment**: Cloudflare Pages (Frontend) + Node.js hosting or Cloudflare-compatible backend

## 📋 Requirements

- Node.js 16+ and npm/yarn
- MongoDB (local or MongoDB Atlas)
- Environment variables configured in `.env` files

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd 971
```

### 2. Setup Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Frontend will run on `http://localhost:3000`

### 3. Setup Backend

In a new terminal:

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Backend will run on `http://localhost:5000`

### 4. Configure MongoDB

Edit `.env` in backend folder:

```
MONGODB_URI=mongodb://localhost:27017/971market
```

For MongoDB Atlas (cloud):

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/971market
```

## 📱 Usage

### User Registration & Login

1. Visit `http://localhost:3000/login`
2. Enter your phone in format: `+971501234567`
3. Account created automatically on first login

### Creating an Ad

1. Login to your account
2. Click "نشر إعلان" (Post Ad)
3. Fill in details (title, description, price, location, etc.)
4. Upload up to 4 images
5. Choose contact method (Call/WhatsApp/Both)
6. Publish

### Daily Ad Limits

- **Free Users**: 1 ad per day
- **With Access Code**: Unlimited ads per day (code expires at end of day)

### Admin Tasks (Requires setup)

Access codes generation and admin features are ready in controllers but need authentication implementation.

## 🔒 Security Features

- Device fingerprinting on login
- IP tracking and logging
- Rate limiting on login and ad creation
- One-time use access codes
- Phone number validation (+971 format)
- Anti-spam protections

## 📧 Environment Variables

### Frontend (.env.local)

```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_APP_NAME=971 Market
NEXT_PUBLIC_SUPPORT_PHONE=+971501234567
NEXT_PUBLIC_SUPPORT_WHATSAPP=971501234567
```

### Backend (.env)

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/971market
NODE_ENV=development
JWT_SECRET=your_secret_key
JWT_EXPIRY=7d
TWILIO_ACCOUNT_SID=your_sid
TWILIO_AUTH_TOKEN=your_token
TWILIO_PHONE_NUMBER=+1234567890
CORS_ORIGIN=http://localhost:3000
```

## 📂 Project Structure

```
971/
├── frontend/              # Next.js React app
│   ├── pages/            # Page routes
│   ├── components/       # Reusable components
│   ├── lib/              # Utilities (API, auth, device fingerprint)
│   ├── styles/           # Global CSS
│   ├── public/           # Static assets
│   ├── next.config.js    # Next.js config
│   └── tailwind.config.js # Tailwind config
├── backend/              # Node.js/Express API
│   ├── src/
│   │   ├── models/       # MongoDB schemas
│   │   ├── controllers/  # Business logic
│   │   ├── routes/       # API routes
│   │   ├── middleware/   # Auth, rate limiting
│   │   ├── utils/        # Utility functions
│   │   ├── config/       # Database config
│   │   └── server.ts     # Express app entry
│   ├── tsconfig.json     # TypeScript config
│   └── package.json
└── docs/                 # Documentation
```

## 🚢 Deployment

### Frontend (Cloudflare Pages)

```bash
cd frontend
npm run build
# Deploy dist folder to Cloudflare Pages
```

### Backend (Node hosting or Cloudflare-compatible backend)

```bash
cd backend
npm run build
# Deploy backend to a Node host such as Railway, Render, or DigitalOcean
```

### Environment Variables for Production

Update `.env` files with production URLs and credentials before deploying.

## 📖 API Documentation

See [docs/API.md](docs/API.md) for detailed API endpoints.

## 🗄️ Database Schema

See [docs/DATABASE.md](docs/DATABASE.md) for database structure.

## 🤝 Contributing

1. Create a feature branch
2. Commit your changes
3. Push to the branch
4. Create a Pull Request

## 📞 Support

For questions or support:
- Phone: +971501234567
- WhatsApp: +971501234567

## 📄 License

MIT License - feel free to use this project

## ⚠️ TODO

- [ ] Implement admin panel with authentication
- [ ] Add SMS OTP via Twilio
- [ ] Implement image upload to Cloudflare R2
- [ ] Add image compression
- [ ] Complete access code admin features
- [ ] Add user blocking system
- [ ] Analytics dashboard
- [ ] Multi-language support (AR/EN)

---

**Made with ❤️ for UAE**
