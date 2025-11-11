# Vercel Deployment Guide

## Prerequisites

- GitHub account
- Vercel account (https://vercel.com)
- Backend deployed on Railway

## Deployment Steps

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit - Agrigo Frontend"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/agrigo-frontend.git
git push -u origin main
```

### 2. Import Project to Vercel

1. Go to https://vercel.com
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset**: Vite
   - **Root Directory**: ./
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### 3. Environment Variables

Add these environment variables in Vercel dashboard:

```
VITE_API_URL=https://backend-production-d8f8.up.railway.app
VITE_TOKEN_STORAGE_KEY=agrigo_auth_token
VITE_ENV=production
```

### 4. Deploy

Click "Deploy" button and wait for the build to complete.

## Backend CORS Configuration

Ensure your Spring Boot backend has CORS configured to accept requests from your Vercel domain:

```java
@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins(
                    "http://localhost:3000",
                    "https://your-app.vercel.app",
                    "https://your-app-*.vercel.app"
                )
                .allowedMethods("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
}
```

## Custom Domain (Optional)

1. Go to your Vercel project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS records as instructed
5. Update CORS configuration in backend

## Continuous Deployment

Vercel automatically deploys when you push to your main branch:

```bash
git add .
git commit -m "Update feature"
git push origin main
```

## Environment-Specific Builds

- **Production**: Automatically uses production environment variables
- **Preview**: Creates preview deployments for pull requests
- **Development**: Use `npm run dev` locally

## Monitoring

- View deployment logs in Vercel dashboard
- Check analytics and performance metrics
- Monitor error rates and response times

## Rollback

If needed, you can rollback to a previous deployment:

1. Go to Deployments tab
2. Find the working deployment
3. Click "Promote to Production"

## Support

For issues:
- Vercel Documentation: https://vercel.com/docs
- Backend logs: Check Railway dashboard
- Frontend logs: Check Vercel deployment logs
