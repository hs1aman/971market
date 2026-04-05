# 🚀 Getting Started with 971 Market

## One-Minute Quick Start

You now have a complete classified ads platform for the UAE! Here's how to run it:

### Terminal 1: Start Backend
```bash
cd backend
npm run dev
```

### Terminal 2: Start Frontend
```bash
cd frontend
npm run dev
```

### Open in Browser
```
http://localhost:3000
```

That's it! You have a working ads platform.

---

## 🎯 Key Features Ready to Use

✅ **Phone-Based Login** - No password, just +971 number
✅ **Post Ads** - Create, edit, delete classified ads
✅ **Browse Ads** - Search and view all published ads
✅ **Services Pages** - 5 professional service pages
✅ **Access Codes** - Unlimited daily ads with premium codes
✅ **User Dashboard** - Manage your own ads
✅ **Anti-Spam** - Device fingerprinting & rate limiting
✅ **Responsive Design** - Works on mobile & desktop

---

## 🧪 Test It Out

### 1. **Login**
- Go to http://localhost:3000/login
- Enter: `+971501234567`
- It creates account automatically ✓

### 2. **Post an Ad**
- Click "نشر إعلان" (Post Ad)
- Fill in title, description, price, location
- Choose contact method (Call/WhatsApp)
- Click publish ✓

### 3. **View Ads**
- Click "الإعلانات" (Ads)
- See all posted ads
- Click to view details ✓

### 4. **Visit Services**
- Click "الخدمات" (Services)
- 5 different services with details
- Call/WhatsApp buttons ✓

### 5. **Dashboard**
- Login and go to dashboard
- See your posted ads
- Edit or delete ads ✓

---

## 🛠️ Useful Commands

### Development
```bash
# Backend - Terminal 1
cd backend
npm run dev              # Start with auto-reload

# Frontend - Terminal 2
cd frontend
npm run dev              # Start with hot reload
```

### Building for Production
```bash
# Frontend
cd frontend
npm run build
npm run start

# Backend
cd backend
npm run build
npm start
```

---

## 🔧 API Endpoints

Base URL: `http://localhost:5000/api`

### Auth
- `POST /auth/login` - Login with phone
- `GET /auth/me` - Get current user

### Ads
- `POST /ads` - Create ad
- `GET /ads` - Get all ads
- `GET /ads/:id` - Get single ad
- `PUT /ads/:id` - Update ad
- `DELETE /ads/:id` - Delete ad

### Access Codes
- `POST /codes/use` - Use/activate code
- `POST /codes/generate` - Create codes (admin)
- `GET /codes/stats` - Code statistics (admin)

See [docs/API.md](docs/API.md) for full documentation.

---

## 📁 File Organization

```
frontend/
├── pages/              ← Frontend pages
├── components/         ← React components  
├── lib/               ← Utilities & API client
└── styles/            ← CSS & Tailwind

backend/
├── src/models/        ← MongoDB schemas
├── src/controllers/   ← Business logic
├── src/routes/        ← API endpoints
└── src/middleware/    ← Auth & rate limiting
```

---

## 🌐 Time to Deploy? 

When ready for production, see [DEPLOYMENT.md](docs/DEPLOYMENT.md) for:
- Cloudflare Pages (frontend)
- Cloudflare Workers or Node hosting (backend)
- MongoDB Atlas setup
- Production environment variables

---

## ⚡ Pro Tips

1. **Hot Reload Works**
   - Edit frontend code → auto-reload in browser
   - Edit backend code → auto-restart server

2. **Check Logs**
   - Backend: Terminal shows requests & errors
   - Frontend: Browser console (F12)

3. **API Testing**
   - Use Postman or Thunder Client
   - Or check [docs/API.md](docs/API.md)

4. **Database**
   - Default: Local MongoDB
   - Can use MongoDB Atlas (cloud)

5. **Troubleshooting**
   - Port 3000/5000 already in use? Kill the process
   - MongoDB not running? Start it first
   - See [SETUP.md](SETUP.md#troubleshooting) for help

---

## 📊 What's Included

### Frontend (Next.js)
- ✅ 7+ pages ready
- ✅ Responsive design
- ✅ API integration
- ✅ Device fingerprinting
- ✅ Authentication
- ✅ Form validation

### Backend (Node.js/Express)
- ✅ MongoDB integration
- ✅ Phone-based auth
- ✅ JWT tokens
- ✅ Rate limiting
- ✅ Device tracking
- ✅ Error handling

### Database (MongoDB)
- ✅ 5 collections ready
- ✅ Proper indexes
- ✅ Data validation
- ✅ Schema documentation

### Security
- ✅ CORS configured
- ✅ Device fingerprinting
- ✅ Rate limiting
- ✅ Input validation
- ✅ IP tracking

---

## 🆘 Need Help?

1. **API Issues?** → See [docs/API.md](docs/API.md)
2. **Database Questions?** → See [docs/DATABASE.md](docs/DATABASE.md)
3. **Deployment Help?** → See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
4. **Setup Problems?** → See [SETUP.md](SETUP.md#troubleshooting)

---

## 📝 Environment Variables

Already configured in:
- `frontend/.env.local` ✓
- `backend/.env` ✓

Change as needed. For production, see [DEPLOYMENT.md](docs/DEPLOYMENT.md).

---

## 🎉 Ready?

```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2 (new terminal)
cd frontend && npm run dev

# Then visit:
# http://localhost:3000
```

**That's it! Your classified ads platform is running! 🚀**

---

Made with ❤️ for UAE | 971 Market v1.0
