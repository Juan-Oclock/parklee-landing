# Parklee Landing Page - Vercel Deployment Guide

## Quick Deploy to Vercel

### Option 1: Deploy via GitHub (Recommended)

1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Sign in and click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js and configure everything
6. Click "Deploy"

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy (run from the parklee-landing directory)
cd parklee-landing
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - What's your project's name? parklee-landing
# - In which directory is your code located? ./
```

## Environment Variables

No environment variables are required for basic deployment. The site will work with default settings.

Optional environment variables:
- `SITE_URL`: Set to your custom domain (e.g., `https://parklee.app`)

## Custom Domain Setup

1. In your Vercel dashboard, go to your project
2. Navigate to Settings > Domains
3. Add your custom domain
4. Update your DNS records as instructed by Vercel

## Build Configuration

The project is optimized for Vercel deployment with:

- ✅ **Next.js 15** with App Router
- ✅ **Turbopack** for fast builds
- ✅ **Image optimization** configured
- ✅ **Security headers** included
- ✅ **Automatic sitemap** generation
- ✅ **SEO optimization** with metadata
- ✅ **Performance optimizations**

## Build Commands

Vercel will automatically use these commands:
- **Build**: `npm run build`
- **Dev**: `npm run dev`
- **Install**: `npm install`

## Performance

Expected performance metrics:
- **First Contentful Paint**: < 1s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **Time to Interactive**: < 3s

## Monitoring

After deployment, monitor your site:
- Use Vercel Analytics for performance insights
- Check Core Web Vitals in Vercel dashboard
- Monitor build logs for any issues

## Troubleshooting

**Build fails?**
- Ensure all dependencies are in package.json
- Check for TypeScript errors: `npm run type-check`
- Verify build locally: `npm run build`

**Images not loading?**
- Ensure images are in the `public/` directory
- Check image file paths are correct
- Verify image formats are supported

**Slow performance?**
- Check bundle size in build output
- Optimize images if needed
- Review JavaScript bundle splits
