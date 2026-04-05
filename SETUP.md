# 971 Market - Setup & Development Guide

## 📦 What's Been Created

A complete full-stack classified ads platform for the UAE with:

✅ **Frontend** - Next.js 14 with React, Tailwind CSS  
✅ **Backend** - Node.js/Express with TypeScript  
✅ **Database** - MongoDB Mongoose models  
✅ **Authentication** - Phone-based login system  
✅ **Features** - Ads, access codes, services, dashboard  
✅ **Security** - Device fingerprinting, rate limiting, IP tracking  
✅ **Deployment** - Cloudflare configuration ready  

## 🚀 Quick Start (5 minutes)

### Prerequisites
- Node.js 16+ and npm installed
- MongoDB running (local: `mongod` or MongoDB Atlas account)

### 1. Install Dependencies (Already Done ✓)

```bash
# Frontend dependencies installed
# Backend dependencies installed
```

### 2. Configure MongoDB

**Option A: Local MongoDB**
```powershell
# Install MongoDB Community Edition from https://www.mongodb.com/try/download/community
# Or use Docker:
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account and cluster
3. Get connection string
4. Update in `backend/.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/971market
   ```

### 3. Start the Backend

```powershell
cd backend
npm run dev
```

Should see:
```
Server running on http://localhost:5000
MongoDB connected successfully
```

### 4. Start the Frontend (New Terminal)

```powershell
cd frontend
npm run dev
```

Should see:
```
ready - started server on 0.0.0.0:3000, url: http://localhost:3000
```

### 5. Open in Browser

- Frontend: http://localhost:3000
- API: http://localhost:5000/api/health

## 📧 Environment Variables

### Frontend (.env.local) - Already configured ✓
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SUPPORT_PHONE=+971501234567
NEXT_PUBLIC_SUPPORT_WHATSAPP=971501234567
```

### Backend (.env) - Already configured ✓
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/971market
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_immediately
CORS_ORIGIN=http://localhost:3000
```

## 🧪 Testing the App

### 1. Login
- Go to http://localhost:3000/login
- Enter phone: `+971501234567`
- Creates account automatically

### 2. Post an Ad
- Click "نشر إعلان" (Post Ad)
- Fill in details
- Publish

### 3. Browse Ads
- Click ads link
- View published ads
- Click to see details

### 4. Use Access Codes
- POST to `http://localhost:5000/api/codes/generate`
- Use code via dashboard
- Enables unlimited daily ads

## 📂 Project Structure

```
971/
├── frontend/                          # Next.js React app
│   ├── pages/
│   │   ├── index.tsx                 # Home page
│   │   ├── login.tsx                 # Login page
│   │   ├── dashboard.tsx             # User dashboard
│   │   ├── ads/
│   │   │   ├── index.tsx            # Ads listing
│   │   │   └── create.tsx           # Create ad form
│   │   └── services/
│   │       ├── index.tsx            # Services listing
│   │       └── [id].tsx             # Service details
│   ├── components/                   # Reusable components
│   ├── lib/
│   │   ├── api.ts                   # API client
│   │   └── deviceFingerprint.ts     # Device fingerprinting
│   ├── styles/globals.css           # Global styles
│   └── package.json
│
├── backend/                           # Express.js API
│   ├── src/
│   │   ├── server.ts                # Express app entry
│   │   ├── models/
│   │   │   ├── User.ts
│   │   │   ├── Ad.ts
│   │   │   ├── AccessCode.ts
│   │   │   ├── Device.ts
│   │   │   └── Log.ts
│   │   ├── controllers/
│   │   │   ├── authController.ts
│   │   │   ├── adsController.ts
│   │   │   └── accessCodeController.ts
│   │   ├── routes/
│   │   │   ├── auth.ts
│   │   │   ├── ads.ts
│   │   │   └── accessCodes.ts
│   │   ├── middleware/
│   │   │   ├── auth.ts
│   │   │   └── rateLimit.ts
│   │   ├── utils/
│   │   │   ├── auth.ts
│   │   │   ├── phoneValidator.ts
│   │   │   └── deviceValidator.ts
│   │   └── config/database.ts
│   └── package.json
│
└── docs/
    ├── API.md                        # API documentation
    ├── DATABASE.md                   # Database schema
    └── DEPLOYMENT.md                 # Deployment guide
```

## 🔄 Development Workflow

### 1. Write Code
- Frontend: `frontend/pages/` or `frontend/components/`
- Backend: `backend/src/` (models, controllers, routes)

### 2. Hot Reload
- Frontend: Auto-reloads on save (Next.js Dev mode)
- Backend: Auto-restarts on save (ts-node-dev)

### 3. Test Changes
- Frontend: http://localhost:3000
- API: http://localhost:5000/api/

### 4. Commit & Deploy
```bash
git add .
git commit -m "Your changes"
git push
```

## 🛠️ Common Commands

### Frontend
```bash
cd frontend

# Development
npm run dev              # Start dev server

# Production
npm run build            # Build for production
npm run start            # Start production server

# Linting
npm run lint             # Run ESLint
```

### Backend
```bash
cd backend

# Development
npm run dev              # Start with auto-reload

# Production
npm run build            # Compile TypeScript
npm start                # Start compiled server

# Linting
npm run lint             # Run ESLint
```

## 🐛 Troubleshooting

### Port Already in Use
```powershell
# Frontend (3000)
lsof -i :3000
kill -9 <PID>

# Backend (5000)
lsof -i :5000
kill -9 <PID>
```

### MongoDB Connection Error
```bash
# Check MongoDB is running
mongodb
# or
docker ps  # If using Docker

# Check connection string in .env
MONGODB_URI=mongodb://localhost:27017/971market
```

### API CORS Errors
- Frontend trying to connect to wrong API URL?
- Check `NEXT_PUBLIC_API_URL` in `frontend/.env.local`
- Check `CORS_ORIGIN` in `backend/.env`

### Dependencies Issues
```bash
# Delete node_modules and reinstall
rm -r node_modules package-lock.json
npm install
```

## 📚 Documentation

- [API Documentation](docs/API.md) - All endpoints
- [Database Schema](docs/DATABASE.md) - Data structure
- [Deployment Guide](docs/DEPLOYMENT.md) - Production deployment
- [Main README](README.md) - Project overview

## 🚀 Deployment Checklist

- [ ] Update environment variables for production
- [ ] Change JWT_SECRET to strong random value
- [ ] Set MONGODB_URI to production database
- [ ] Update CORS_ORIGIN to production domain
- [ ] Build frontend: `npm run build`
- [ ] Build backend: `npm run build`
- [ ] Deploy to Cloudflare Pages (frontend)
- [ ] Deploy to hosting (backend)
- [ ] Test all features on production
- [ ] Set up monitoring and logging
- [ ] Configure backups

## 💡 Next Steps

1. **Local Development**
   - [ ] Start MongoDB
   - [ ] Run `npm run dev` in backend terminal
   - [ ] Run `npm run dev` in frontend terminal
   - [ ] Test features at http://localhost:3000

2. **Customize**
   - [ ] Update phone numbers in .env files
   - [ ] Customize colors in tailwind.config.js
   - [ ] Add your content/images
   - [ ] Update service pages

3. **Add Features**
   - [ ] SMS OTP with Twilio
   - [ ] Image upload to Cloudflare R2
   - [ ] Admin panel authentication
   - [ ] User analytics
   - [ ] Email notifications

4. **Deploy**
   - [ ] Push to GitHub
   - [ ] Deploy frontend to Cloudflare Pages
   - [ ] Deploy backend to hosting
   - [ ] Set up custom domain
   - [ ] Configure SSL/TLS

## 📞 Support

For help or questions:
- Check [API.md](docs/API.md) for endpoints
- Check [DATABASE.md](docs/DATABASE.md) for schema
- Check [DEPLOYMENT.md](docs/DEPLOYMENT.md) for production setup

## 🎯 Project Status

✅ All files created and dependencies installed
✅ Ready for local development
⏳ Next: Start the development servers and begin testing

---

**Happy coding! 🚀**

Created: April 5, 2026
Project: 971 Market - Classified Ads Platform for UAE
