# Deployment Guide

## Cloudflare Deployment

### Frontend Deployment (Cloudflare Pages)

#### Prerequisites
- Cloudflare account
- GitHub repository with the project

#### Steps

1. **Build the Frontend**
   ```bash
   cd frontend
   npm run build
   ```

2. **Connect to Cloudflare Pages**
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
   - Navigate to "Pages"
   - Click "Connect to Git"
   - Select your repository
   - Configure build settings:
     - **Framework preset**: Next.js
     - **Build command**: `npm run build`
     - **Build output directory**: `.next`
   - Set environment variables (see below)
   - Deploy

3. **Environment Variables on Cloudflare Pages**
   ```
   NEXT_PUBLIC_API_URL=https://your-api-domain.com/api
   NEXT_PUBLIC_SUPPORT_PHONE=+971501234567
   NEXT_PUBLIC_SUPPORT_WHATSAPP=971501234567
   ```

4. **Custom Domain**
   - In project settings → Custom domain
   - Add your domain (e.g., 971market.com)

### Backend Deployment

#### Option 1: Cloudflare Workers

1. **Install Wrangler**
   ```bash
   npm install -g wrangler
   ```

2. **Configure wrangler.toml**
   ```toml
   name = "971-market-api"
   main = "dist/server.js"
   compatibility_date = "2024-01-01"
   
   [env.production]
   routes = [
     { pattern = "api.971market.com/*", zone_name = "971market.com" }
   ]
   
   [[env.production.vars]]
   MONGODB_URI = "mongodb+srv://..."
   NODE_ENV = "production"
   # Add other environment variables
   ```

3. **Deploy to Workers**
   ```bash
   cd backend
   npm run build
   wrangler deploy --env production
   ```

#### Option 2: Traditional Node.js Hosting

You can use platforms like:
- Heroku
- Railway.app
- DigitalOcean
- AWS EC2
- Render.com

**Example for Railway:**

1. Connect GitHub repository to Railway
2. Set environment variables in Railway dashboard
3. Railway auto-deploys on push

### Environment Variables for Production

#### Frontend (.env.local on Cloudflare Pages)
```
NEXT_PUBLIC_API_URL=https://api.971market.com
NEXT_PUBLIC_APP_NAME=971 Market
NEXT_PUBLIC_SUPPORT_PHONE=+971501234567
NEXT_PUBLIC_SUPPORT_WHATSAPP=971501234567
```

#### Backend (.env) 
```
PORT=8080
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/971market?retryWrites=true
NODE_ENV=production
JWT_SECRET=<GENERATE-STRONG-SECRET>
JWT_EXPIRY=7d
TWILIO_ACCOUNT_SID=<YOUR-SID>
TWILIO_AUTH_TOKEN=<YOUR-TOKEN>
TWILIO_PHONE_NUMBER=<YOUR-TWILIO-NUMBER>
R2_ACCESS_KEY_ID=<YOUR-ACCESS-KEY>
R2_SECRET_ACCESS_KEY=<YOUR-SECRET>
R2_BUCKET_NAME=971market-images
R2_REGION=auto
CORS_ORIGIN=https://971market.com
```

## Database Setup

### MongoDB Atlas (Recommended for Production)

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Create a database user
4. Whitelist IP addresses
5. Get connection string
6. Use in `MONGODB_URI` environment variable

### Self-Hosted MongoDB

```bash
# Docker installation
docker run -d \
  -p 27017:27017 \
  --name mongodb \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=password \
  mongo:latest
```

## Domain Configuration

### DNS Records

```
Type  | Name | Content
------|------|------------------
CNAME | www  | <cloudflare-pages-domain>
CNAME | api  | <api-hosting-domain>
```

### Cloudflare DNS

1. Add domain to Cloudflare
2. Update nameservers at domain registrar
3. Set DNS records:
   - `www` → Cloudflare Pages URL
   - `api` → API endpoint
   - `@` → Main domain (www or Pages)

## SSL/TLS Certificate

- Cloudflare provides free SSL/TLS
- Set to "Full" mode for custom origin
- Origin certificates can be generated in Cloudflare

## Performance Optimization

### Frontend
- Next.js Image Optimization ✓
- Code splitting automatic ✓
- CSS minification automatic ✓
- Gzip compression via Cloudflare ✓

### Backend
- Enable gzip compression
- Use CDN for static assets
- Database connection pooling
- API rate limiting (already implemented)

### Database
- Create indexes (done in models) ✓
- Enable compression
- Regular backups (MongoDB Atlas automatic)

## Monitoring

### Application Monitoring
- Cloudflare Analytics
- Backend logs
- Database monitoring (MongoDB Atlas provides this)

### Error Tracking
- Sentry integration (optional)
- Application logging

## Backup Strategy

### Database
- MongoDB Atlas automatic backups
- Enable daily backups minimum

### Code
- GitHub repository
- Release tags for versions

## Scaling Considerations

- Database: MongoDB Atlas auto-scaling
- Frontend: Cloudflare CDN handles scaling
- Backend: Containerize for horizontal scaling

## Security Checklist

- [ ] Change default admin password
- [ ] Use strong JWT secret
- [ ] Enable HTTPS everywhere
- [ ] Configure CORS properly
- [ ] Rate limiting enabled ✓
- [ ] Input validation ✓
- [ ] SQL injection prevention (N/A - MongoDB)
- [ ] XSS protection (Next.js helps)
- [ ] CSRF protection (implement if forms)
- [ ] Regular security updates

## Troubleshooting

### CORS Errors
- Check `CORS_ORIGIN` matches frontend domain
- Frontend domain in Cloudflare Pages

### Database Connection
- Verify `MONGODB_URI` format
- Check IP whitelist in MongoDB Atlas
- Test connection locally first

### API Timeout
- Check Cloudflare Workers timeout limits
- Optimize database queries
- Implement caching

### Build Failures
- Check build logs in Cloudflare
- Verify Node.js version compatibility
- Test build locally: `npm run build`

## Post-Deployment

1. Test all features thoroughly
2. Set up monitoring alerts
3. Configure backups
4. Document deployment process
5. Create runbook for common issues
