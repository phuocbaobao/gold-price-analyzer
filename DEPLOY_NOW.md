# Quick Vercel Deployment Instructions

## One-Command Deployment (Fastest)

```bash
# Login to Vercel (first time only)
vercel login

# Deploy to Vercel
vercel
```

Follow the interactive prompts, then:

```bash
# Set the required environment variable
vercel env add USE_JSON_DB
# Enter: true
# Select: Production, Preview, Development (all)

# Deploy to production with the environment variable
vercel --prod
```

## Your Site is Live! 🎉

After deployment, you'll get a URL like:
- `https://gold-price-analyzer-xxx.vercel.app`

## What Works on Vercel

✅ View gold prices and charts (from pre-loaded data)  
✅ Filter by date range  
✅ View statistics  
✅ All visualization features  

❌ Crawler endpoint (won't persist data - serverless limitation)

## To Update Data on Vercel

1. Crawl data locally:
   ```bash
   pnpm crawl -- --start 2026-01-01 --end 2026-02-28
   ```

2. Export to JSON:
   ```bash
   pnpm export-json
   ```

3. Deploy updated data:
   ```bash
   git add data/gold_prices.json
   git commit -m "Update gold prices"
   git push
   vercel --prod
   ```

## Alternative: GitHub + Vercel Dashboard

If you prefer using GitHub:

1. Push to GitHub:
   ```bash
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. Import to Vercel:
   - Go to https://vercel.com/new
   - Import your GitHub repository
   - Add environment variable: `USE_JSON_DB=true`
   - Deploy!

## Need Help?

See `VERCEL_DEPLOYMENT.md` for detailed instructions and troubleshooting.
