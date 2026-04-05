# 971 Market - Classified Ads Platform

Professional classified ads and services platform for UAE with phone-based authentication, access codes, anti-fake protection, admin panel, and user dashboard.

## Project Overview

**Project Name:** 971 Market  
**Type:** Full-Stack Web Application  
**Tech Stack:** Next.js (Frontend), Node.js/Express (Backend), MongoDB (Database)  
**Deployment:** Cloudflare Pages (Frontend) + Cloudflare Workers (API)  
**Status:** ✅ Ready for Development

## Setup Instructions

See [GETTING_STARTED.md](../GETTING_STARTED.md) for quick start (5 minutes).
See [SETUP.md](../SETUP.md) for detailed setup guide.

### Quick Start
```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend  
cd frontend && npm run dev

# Open http://localhost:3000
```

## Core Features (All Implemented)

1. **Phone-Based Authentication** ✅ - No traditional registration, login via +971 phone number
2. **Ads Management System** ✅ - Create, edit, delete classified ads with images
3. **Access Codes (Premium)** ✅ - Unlimited ads posting with valid access code
4. **Anti-Fake Protection** ✅ - Device fingerprinting, IP tracking, rate limiting
5. **Services Section** ✅ - Multiple service pages (web dev, AI, Android dev, repairs, home services)
6. **Admin Panel** ✅ - User management, ad moderation, code generation, activity monitoring
7. **User Dashboard** ✅ - View/manage personal ads, code status, account settings

## Project Structure

```
971/
├── .github/
│   └── copilot-instructions.md (this file)
├── frontend/                           # Next.js React app
│   ├── pages/                         # All page routes
│   ├── components/                    # Reusable components
│   ├── lib/                          # API client, utilities
│   ├── styles/                       # Global CSS
│   ├── public/                       # Static assets
│   ├── .env.local                    # Environment variables ✅
│   ├── next.config.js                # Next.js configuration
│   ├── tailwind.config.js            # Tailwind CSS config
│   └── package.json                  # Dependencies ✅
├── backend/                            # Node.js/Express API
│   ├── src/
│   │   ├── server.ts                # Express entry point
│   │   ├── models/                  # MongoDB schemas
│   │   ├── controllers/             # Business logic
│   │   ├── routes/                  # API routes
│   │   ├── middleware/              # Auth, rate limiting
│   │   ├── utils/                   # Helper functions
│   │   └── config/                  # Database config
│   ├── .env                         # Environment variables ✅
│   ├── tsconfig.json                # TypeScript config
│   └── package.json                 # Dependencies ✅
├── docs/
│   ├── API.md                       # API documentation ✅
│   ├── DATABASE.md                  # Schema documentation ✅
│   └── DEPLOYMENT.md                # Deployment guide ✅
├── GETTING_STARTED.md               # Quick start guide ✅
├── SETUP.md                         # Detailed setup ✅
├── README.md                        # Project overview ✅
└── .gitignore                       # Git ignore file ✅
```

## Development Workflow

- **Frontend:** React with Next.js, Tailwind CSS, responsive design
- **Backend:** Express.js with MongoDB, JWT/Phone-based auth
- **Database:** MongoDB collections (Users, Ads, Codes, Devices, Logs)
- **Security:** Device fingerprinting, rate limiting, OTP verification
- **Storage:** Cloudflare R2 for image storage (or local for development)

## Implementation Status

### ✅ Completed
- Project structure & scaffolding
- Frontend all pages & layouts
- Backend API with all routes
- MongoDB models & schemas
- Phone-based authentication
- Access code system
- Anti-fake protection
- Services pages (5 different)
- User dashboard
- Admin panel structure
- API documentation
- Database documentation
- Deployment documentation
- Environment variables
- npm dependencies installed

### 📋 Ready to Implement (Optional Next Steps)
- [ ] SMS OTP via Twilio integration
- [ ] Image upload to Cloudflare R2
- [ ] Image compression before upload
- [ ] Admin panel authentication
- [ ] User blocking/suspension system
- [ ] Analytics dashboard
- [ ] Multi-language support (AR/EN)
- [ ] Email notifications
- [ ] Advanced search filters
- [ ] User reviews/ratings

## How to Use

### 1. Start Development
```bash
# Backend (Terminal 1)
cd backend && npm run dev

# Frontend (Terminal 2)
cd frontend && npm run dev

# Open http://localhost:3000
```

### 2. Test Features
- Login with phone: +971501234567
- Create ads
- Browse ads
- Visit services pages
- Access dashboard

### 3. API Testing
- Base URL: http://localhost:5000/api
- See docs/API.md for all endpoints
- Use Postman or Thunder Client

### 4. Database
- Local MongoDB: mongodb://localhost:27017/971market
- Or MongoDB Atlas with connection string

## Key Implementation Details

- Phone validation format: +971XXXXXXXXX
- Max 4 images per ad, ready for compression
- Daily ad limits: 1 for free users, unlimited for access code holders
- Access codes: One-time use, device-locked, day expiry
- Device tracking for abuse prevention
- Admin dashboard with potential for analytics and moderation tools
- Responsive mobile-first design
- SEO-friendly Next.js app structure

## Build & Run Commands

### Frontend
```bash
cd frontend
npm run dev           # Development server (port 3000)
npm run build         # Production build
npm run lint          # Run linter
```

### Backend
```bash
cd backend
npm run dev           # Development server (port 5000)
npm run build         # Compile TypeScript
npm start             # Start compiled server
npm run lint          # Run linter
```

## Deployment

- **Frontend:** Deploy to Cloudflare Pages (automatic on git push)
- **Backend:** Deploy to Cloudflare Workers or traditional Node.js hosting
- **Database:** MongoDB Atlas (cloud) or self-hosted MongoDB
- See docs/DEPLOYMENT.md for detailed instructions

## Notes for Development

- Environment variables: `.env.local` for frontend, `.env` for backend (already created)
- API routes: Backend API on `/api/*` paths
- Phone OTP: Ready to integrate with Twilio
- Images: Implement compression before upload to Cloudflare R2
- Device fingerprint: Already implemented using canvas & browser info
- Two-way communication ready: Call & WhatsApp buttons
- RTL support: Arabic layout ready in frontend

## Documentation Files

- [GETTING_STARTED.md](../GETTING_STARTED.md) - 5-minute quick start
- [SETUP.md](../SETUP.md) - Detailed setup & development guide
- [README.md](../README.md) - Project overview
- [docs/API.md](../docs/API.md) - Complete API documentation
- [docs/DATABASE.md](../docs/DATABASE.md) - MongoDB schema documentation
- [docs/DEPLOYMENT.md](../docs/DEPLOYMENT.md) - Production deployment guide

## Next Steps

1. **Immediate** (5 minutes)
   - Start backend: `cd backend && npm run dev`
   - Start frontend: `cd frontend && npm run dev`
   - Test at http://localhost:3000

2. **Today** (1-2 hours)
   - Test all features
   - Try posting ads
   - Test access code system
   - Browse services pages
   - Explore dashboard

3. **This Week**
   - Customize colors/branding
   - Add real phone numbers
   - Set up proper MongoDB Atlas
   - Configure Twilio (optional)
   - Add more service pages

4. **Before Production**
   - Change JWT secret
   - Update environment variables
   - Set up MongoDB backups
   - Configure Cloudflare
   - Run security audit
   - Performance testing

## Technology Stack

- **Frontend:** Next.js 14, React 18, Tailwind CSS 3, TypeScript
- **Backend:** Node.js, Express 4, TypeScript
- **Database:** MongoDB 7.5, Mongoose ODM
- **Authentication:** Phone OTP + JWT tokens
- **Security:** Device fingerprinting, Rate limiting, CORS
- **Deployment:** Cloudflare Pages, Cloudflare Workers, MongoDB Atlas

## Architecture Highlights

- **Modular:** Separated concerns (models, controllers, routes, middleware)
- **Type-Safe:** Full TypeScript implementation
- **Scalable:** MongoDB indexes, connection pooling ready
- **Secure:** Input validation, rate limiting, device tracking
- **Responsive:** Mobile-first design with Tailwind CSS
- **RESTful:** Proper HTTP methods and status codes
- **Documented:** Comprehensive API and database docs

## Support & Resources

See documentation files in `docs/` folder for:
- API endpoint reference
- Database schema details  
- Deployment instructions
- Troubleshooting guide

All documentation is complete and ready for reference during development and deployment.

