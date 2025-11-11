# DEPLOY TO VERCEL - STEP BY STEP GUIDE

## Prerequisites Check
- [x] Backend running on Railway
- [x] Build successful (npm run build)
- [x] All tests passing locally

## Method 1: Vercel CLI (Fastest)

### Step 1: Install Vercel CLI
```powershell
npm install -g vercel
```

### Step 2: Login to Vercel
```powershell
vercel login
```
Follow the prompts to authenticate.

### Step 3: Deploy
```powershell
# From project root
cd C:\backend\frontend

# Deploy to production
vercel --prod
```

### Step 4: Set Environment Variables
```powershell
vercel env add VITE_API_URL production
# Enter: https://backend-production-d8f8.up.railway.app

vercel env add VITE_TOKEN_STORAGE_KEY production
# Enter: agrigo_auth_token

vercel env add VITE_ENV production
# Enter: production
```

### Step 5: Redeploy with Environment Variables
```powershell
vercel --prod
```

---

## Method 2: GitHub + Vercel (Automated CI/CD)

### Step 1: Create GitHub Repository
```powershell
# Initialize git
cd C:\backend\frontend
git init
git add .
git commit -m "Initial commit: Agrigo Platform v1.0"
```

### Step 2: Push to GitHub
```powershell
# Replace with your GitHub username
git remote add origin https://github.com/YOUR_USERNAME/agrigo-frontend.git
git branch -M main
git push -u origin main
```

### Step 3: Import to Vercel
1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Select your GitHub repository
4. Configure:
   - **Framework**: Vite
   - **Root Directory**: ./
   - **Build Command**: npm run build
   - **Output Directory**: dist

### Step 4: Add Environment Variables in Vercel Dashboard
Navigate to: Settings → Environment Variables

Add:
```
VITE_API_URL = https://backend-production-d8f8.up.railway.app
VITE_TOKEN_STORAGE_KEY = agrigo_auth_token
VITE_ENV = production
```

### Step 5: Deploy
Click "Deploy" button. Vercel will:
1. Clone repository
2. Install dependencies
3. Run build
4. Deploy to CDN

---

## Method 3: Direct Upload (No Git)

### Step 1: Build Locally
```powershell
npm run build
```

### Step 2: Deploy Build Folder
```powershell
vercel --prod --prebuilt
```

---

## Post-Deployment Steps

### 1. Get Deployment URL
Vercel will provide a URL like: `https://agrigo-platform.vercel.app`

### 2. Update Backend CORS

Add your Vercel domain to Spring Boot backend:

```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
            .allowedOrigins(
                "http://localhost:3000",
                "https://agrigo-platform.vercel.app",
                "https://*.vercel.app"
            )
            .allowedMethods("*")
            .allowedHeaders("*")
            .allowCredentials(true);
    }
}
```

### 3. Test Deployment

Visit your Vercel URL and test:
- [ ] Homepage loads
- [ ] Login works
- [ ] Register works
- [ ] Dashboard accessible
- [ ] Crops CRUD
- [ ] Orders view
- [ ] Store management
- [ ] API calls successful
- [ ] No CORS errors

### 4. Configure Custom Domain (Optional)

In Vercel Dashboard:
1. Go to Settings → Domains
2. Add your custom domain
3. Update DNS records
4. Wait for SSL certificate

---

## Continuous Deployment

Once connected to GitHub:
```powershell
# Make changes
git add .
git commit -m "Update: feature description"
git push origin main

# Vercel automatically deploys!
```

---

## Troubleshooting

### Build Fails
```powershell
# Check locally
npm run build

# Check logs in Vercel dashboard
vercel logs
```

### CORS Errors
- Verify backend CORS configuration
- Check VITE_API_URL environment variable
- Ensure backend is running on Railway

### 404 Errors on Refresh
- Verify vercel.json has rewrites configured
- Check that SPA routing is enabled

### Environment Variables Not Working
```powershell
# List environment variables
vercel env ls

# Pull environment variables locally
vercel env pull
```

---

## Monitoring

### Vercel Dashboard
- **Analytics**: Traffic, performance
- **Logs**: Runtime errors
- **Deployments**: History and status

### Check Status
```powershell
vercel ls
```

---

## Rollback

If something goes wrong:

```powershell
# Via CLI
vercel rollback <deployment-url>

# Via Dashboard
1. Go to Deployments
2. Find working version
3. Click "Promote to Production"
```

---

## Quick Commands Reference

```powershell
# Deploy
vercel --prod

# Check status
vercel ls

# View logs
vercel logs

# Environment variables
vercel env ls
vercel env add <name> <environment>
vercel env pull

# Rollback
vercel rollback <url>

# Remove project
vercel remove <project-name>
```

---

## Support

- **Vercel Support**: https://vercel.com/support
- **Documentation**: https://vercel.com/docs
- **Community**: https://github.com/vercel/vercel/discussions

---

**Ready to deploy? Choose your method and follow the steps above!**
