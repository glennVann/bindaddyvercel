# BinDaddy Next.js Frontend - Vercel Deployment Guide

## Quick Start

This is a Next.js application for the BinDaddy e-commerce platform. Follow these steps to deploy to Vercel.

## Prerequisites

- Vercel account (https://vercel.com)
- GitHub account (https://github.com)
- Git installed locally
- Node.js 18+ (for local development)

## Step 1: Prepare Your Local Repository

### 1.1 Initialize Git (if not already done)

```bash
cd bindaddy-nextjs
git init
git add .
git commit -m "Initial commit: BinDaddy Next.js frontend"
```

### 1.2 Create GitHub Repository

1. Go to https://github.com/new
2. Create a new repository named `bindaddy-nextjs`
3. Choose public or private
4. Click "Create repository"

### 1.3 Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/bindaddy-nextjs.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy to Vercel

### 2.1 Connect Vercel to GitHub

1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Authorize Vercel to access your GitHub account
4. Select the `bindaddy-nextjs` repository

### 2.2 Configure Project Settings

**Framework**: Next.js (auto-detected)
**Root Directory**: ./
**Build Command**: `npm run build` (default)
**Install Command**: `npm install` (default)

### 2.3 Set Environment Variables

Add the following environment variables in Vercel:

```
NEXT_PUBLIC_API_URL = https://your-api-domain.com/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY = pk_live_your_key_here
```

**For Development/Preview:**
```
NEXT_PUBLIC_API_URL = http://localhost:5000/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY = pk_test_your_key_here
```

### 2.4 Deploy

Click "Deploy" and wait for the build to complete (2-5 minutes).

Your site will be live at: `https://bindaddy-nextjs.vercel.app`

## Step 3: Configure Custom Domain

### 3.1 Add Domain in Vercel

1. Go to your Vercel project dashboard
2. Click "Settings" → "Domains"
3. Enter your domain: `bindaddy.ca`
4. Click "Add"

### 3.2 Update DNS Records

Vercel will provide DNS records to add to your domain registrar.

**For Namecheap:**
1. Log in to Namecheap
2. Go to Domain List
3. Click "Manage" next to your domain
4. Click "Advanced DNS"
5. Add the CNAME record Vercel provides

**For Google Domains:**
1. Go to Google Domains
2. Select your domain
3. Click "DNS"
4. Add the CNAME record

Wait 24-48 hours for DNS propagation.

### 3.3 Verify Domain

Once DNS is configured, click "Verify" in Vercel.

## Step 4: Configure Backend Connection

### 4.1 Update Environment Variables

In Vercel project settings, update:

```
NEXT_PUBLIC_API_URL = https://your-aspnet-api.com/api
```

This should point to your ASP.NET Core backend API.

### 4.2 Configure CORS on Backend

In your ASP.NET Core `Program.cs`, ensure CORS is configured:

```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowVercel", builder =>
    {
        builder.WithOrigins(
            "https://bindaddy-nextjs.vercel.app",
            "https://bindaddy.ca",
            "http://localhost:3000"
        )
        .AllowAnyMethod()
        .AllowAnyHeader();
    });
});

app.UseCors("AllowVercel");
```

## Step 5: Deploy Updates

### 5.1 Push Changes

```bash
git add .
git commit -m "Update configuration"
git push origin main
```

Vercel automatically deploys when you push to GitHub:
- Pushes to `main` → Production deployment
- Pushes to other branches → Preview deployments

### 5.2 Manual Deployment

```bash
npm i -g vercel
vercel
```

## Local Development

### Install Dependencies

```bash
npm install
# or
pnpm install
# or
yarn install
```

### Run Development Server

```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

Open http://localhost:3000 in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Environment Variables

### Development (.env.local)

```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

### Production (.env.production)

```
NEXT_PUBLIC_API_URL=https://api.bindaddy.ca/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
```

## Troubleshooting

### Build Fails

**Error**: `Module not found`
```bash
npm install missing-package
git add package.json package-lock.json
git commit -m "Add missing dependency"
git push
```

### API Connection Issues

1. Check `NEXT_PUBLIC_API_URL` in environment variables
2. Verify CORS configuration on backend
3. Test API directly: `curl https://your-api.com/api/products`
4. Check browser console for errors

### Domain Not Working

1. Wait 24-48 hours for DNS propagation
2. Check DNS records are correct
3. Clear browser cache
4. Use different browser to test

### Slow Performance

1. Check Vercel Analytics
2. Optimize images with `next/image`
3. Minimize JavaScript bundles
4. Enable caching headers

## Monitoring

### View Deployments

1. Go to Vercel project dashboard
2. Click "Deployments"
3. See deployment history
4. Rollback to previous versions if needed

### View Logs

1. Click on a deployment
2. Click "Logs"
3. See build and runtime logs

### Analytics

1. Click "Analytics"
2. View page views, Core Web Vitals, response times

## Best Practices

### 1. Environment Variables

Never commit sensitive keys to Git. Use Vercel's environment variables.

### 2. Image Optimization

Use Next.js Image component:

```tsx
import Image from 'next/image'

<Image
  src={imageUrl}
  alt="Description"
  width={300}
  height={300}
/>
```

### 3. Error Handling

```tsx
try {
  const data = await api.getProducts();
  setProducts(data);
} catch (error) {
  console.error('Error:', error);
  setError('Failed to load products');
}
```

### 4. Performance

- Use dynamic imports for large components
- Implement pagination for large lists
- Cache API responses when possible
- Lazy load images

## Support

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **GitHub Issues**: Create an issue in your repository

## Summary

| Step | Time | Status |
|------|------|--------|
| Create Next.js project | 2 min | ✅ Done |
| Push to GitHub | 2 min | ⏳ Your turn |
| Deploy to Vercel | 5 min | ⏳ Your turn |
| Configure domain | 5 min | ⏳ Your turn |
| DNS propagation | 24-48 hrs | ⏳ Your turn |
| **Total** | **~15 min** | |

**You're all set! Deploy your Next.js frontend to Vercel now! 🚀**
