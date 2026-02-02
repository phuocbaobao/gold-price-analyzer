# Vercel Deployment Guide

## Overview

This guide will help you deploy the Gold Price Analyzer to Vercel. The application uses a JSON-based data store for Vercel deployment (instead of SQLite which doesn't work in serverless environments).

## Prerequisites

1. A [Vercel account](https://vercel.com/signup)
2. Git repository initialized
3. Vercel CLI installed (already done)

## Deployment Steps

### Option 1: Deploy via Vercel CLI (Recommended)

1. **Initialize Git Repository** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Gold Price Analyzer"
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy to Vercel**:
   ```bash
   vercel
   ```
   
   Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? (Select your account)
   - Link to existing project? **N**
   - Project name? (Accept default or choose custom)
   - In which directory is your code located? **./`**
   - Want to override settings? **N**

4. **Set Environment Variable**:
   After deployment, set the environment variable in Vercel:
   ```bash
   vercel env add USE_JSON_DB
   ```
   Enter value: `true`
   Select environment: **Production, Preview, Development**

5. **Redeploy with Environment Variable**:
   ```bash
   vercel --prod
   ```

### Option 2: Deploy via Vercel Dashboard

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Gold Price Analyzer"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**:
   - Go to [vercel.com/new](https://vercel.com/new)
   - Click "Import Project"
   - Select your GitHub repository
   - Click "Import"

3. **Configure Project**:
   - Framework Preset: **Nuxt.js**
   - Root Directory: **./`**
   - Build Command: `pnpm vercel-build` (or leave default)
   - Output Directory: `.output` (or leave default)

4. **Add Environment Variable**:
   - In project settings → Environment Variables
   - Add: `USE_JSON_DB` = `true`
   - Select all environments (Production, Preview, Development)

5. **Deploy**:
   - Click "Deploy"
   - Wait for build to complete

## Important Notes

### Database Behavior

- **Local Development**: Uses SQLite database (`gold_prices.db`)
- **Vercel Production**: Uses JSON file (`data/gold_prices.json`)

### Data Management

The deployed version is **read-only** and displays pre-crawled data. The crawler API endpoints will not persist data on Vercel due to the ephemeral filesystem.

**To update data on Vercel:**

1. Crawl data locally:
   ```bash
   pnpm crawl -- --start 2026-01-01 --end 2026-02-28
   ```

2. Export to JSON:
   ```bash
   pnpm export-json
   ```

3. Commit and push:
   ```bash
   git add data/gold_prices.json
   git commit -m "Update gold price data"
   git push
   ```

4. Vercel will automatically redeploy with updated data

### Features Available on Vercel

✅ **Working:**
- View gold prices (from JSON data)
- Interactive charts
- Price statistics
- Date range queries
- All read operations

❌ **Not Working:**
- Crawler endpoint (data won't persist)
- New data insertion

## Vercel Environment Variables

Set these in your Vercel project settings:

| Variable | Value | Description |
|----------|-------|-------------|
| `USE_JSON_DB` | `true` | Use JSON instead of SQLite |

## Custom Domain (Optional)

1. Go to your project in Vercel Dashboard
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

## Troubleshooting

### Build Fails

**Error: Cannot find module 'better-sqlite3'**
- This is normal. The JSON database will be used instead.
- Make sure `USE_JSON_DB=true` is set in Vercel environment variables.

**Error: data/gold_prices.json not found**
- Run `pnpm export-json` locally
- Commit the `data` folder
- Push to repository

### No Data Showing

1. Check that `data/gold_prices.json` exists in repository
2. Verify environment variable `USE_JSON_DB=true` is set
3. Check Vercel build logs for errors

### 500 Internal Server Error

- Check Vercel function logs in dashboard
- Ensure all dependencies are installed
- Verify the data file is properly formatted JSON

## Monitoring

- View logs: Vercel Dashboard → Project → Deployments → Click deployment → "View Function Logs"
- Analytics: Vercel Dashboard → Project → Analytics

## Scaling Considerations

For production use with frequent data updates, consider:

1. **Vercel Postgres** - Use Vercel's PostgreSQL database
2. **Supabase** - Free PostgreSQL hosting with real-time features
3. **PlanetScale** - Serverless MySQL database
4. **MongoDB Atlas** - NoSQL database with free tier

## Support

For issues specific to:
- **Vercel deployment**: [Vercel Support](https://vercel.com/support)
- **This application**: Check GitHub issues or create a new one

## Useful Commands

```bash
# Deploy to preview
vercel

# Deploy to production
vercel --prod

# View logs
vercel logs

# Remove deployment
vercel remove <deployment-url>

# List projects
vercel list
```

## Next Steps After Deployment

1. Test all features on the deployed site
2. Set up custom domain (optional)
3. Configure analytics (built into Vercel)
4. Set up monitoring/alerts
5. Schedule data updates (via GitHub Actions + cron)
