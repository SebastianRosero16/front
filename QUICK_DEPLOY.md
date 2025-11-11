# Quick Deployment Script

## Option 1: CLI Deployment (Recommended)

### Install Vercel CLI
```bash
npm install -g vercel
```

### Login to Vercel
```bash
vercel login
```

### Deploy to Production
```bash
# Build the project
npm run build

# Deploy to Vercel
vercel --prod
```

### Configure Environment Variables via CLI
```bash
vercel env add VITE_API_URL production
# Enter: https://backend-production-d8f8.up.railway.app

vercel env add VITE_TOKEN_STORAGE_KEY production
# Enter: agrigo_auth_token

vercel env add VITE_ENV production
# Enter: production
```

## Option 2: GitHub Integration (Automatic)

1. Push code to GitHub
2. Import project in Vercel dashboard
3. Configure environment variables
4. Auto-deploy on every push

## Verify Deployment

After deployment, verify:

1. Visit your Vercel URL
2. Test login functionality
3. Check browser console for errors
4. Verify API calls to Railway backend
5. Test all CRUD operations

## Common Issues

### CORS Errors
- Ensure backend allows your Vercel domain
- Check CORS configuration in Spring Boot

### API Connection Issues
- Verify VITE_API_URL is correct
- Ensure backend is running on Railway
- Check Railway logs for errors

### Build Failures
- Run `npm install` locally
- Run `npm run build` locally to test
- Check Vercel build logs

## Production Checklist

- [ ] Backend deployed on Railway
- [ ] CORS configured for Vercel domain
- [ ] Environment variables set in Vercel
- [ ] Build successful
- [ ] Login/Register working
- [ ] API calls successful
- [ ] All pages accessible
- [ ] Mobile responsive
- [ ] SSL certificate active (https)

## Rollback Procedure

```bash
# List deployments
vercel ls

# Rollback to specific deployment
vercel rollback <deployment-url>
```

## Update Deployment

```bash
# Make changes
git add .
git commit -m "Update: description"
git push origin main

# Or direct deployment
vercel --prod
```
