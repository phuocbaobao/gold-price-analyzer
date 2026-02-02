# Gold Price Analyzer - Quick Start Guide

## What You Have

A fully functional gold price crawler and analyzer that:
- Crawls gold prices from https://phuquygroup.vn
- Stores data in a local SQLite database (`gold_prices.db`)
- Provides both a web interface and CLI tool
- Supports date range queries from 2026-01-01 to today

## Files Created

```
gold-price-analyzer/
├── server/
│   ├── api/
│   │   ├── crawler/
│   │   │   └── run.get.ts      # API endpoint to crawl data
│   │   └── prices.get.ts       # API endpoint to retrieve data
│   └── utils/
│       ├── crawler.ts          # Web crawler logic
│       └── database.ts         # SQLite database operations
├── scripts/
│   └── crawl.ts                # CLI crawling tool
├── app/
│   └── app.vue                 # Web UI
└── gold_prices.db              # SQLite database (created after first crawl)
```

## Quick Start

### 1. Crawl Data via CLI

```bash
# Crawl from 2026-01-01 to today
pnpm crawl

# Crawl specific date range
pnpm crawl -- --start 2026-01-01 --end 2026-01-31

# Show help
pnpm crawl -- --help
```

### 2. Use the Web Interface

```bash
# Start development server
pnpm dev
```

Then visit http://localhost:3000

The web interface has two main pages:

**Home Page (`/`)**
- **Crawl Section**: Set date range and start crawling
- **View Prices**: View prices for a specific date in table format
- **Available Dates**: See all dates with data in the database

**Chart Page (`/chart`)**
- **Interactive Line Chart**: Visualize gold price trends over time
- **Gold Type Selection**: Choose from 12+ different gold types
- **Date Range Filter**: Customize the chart's date range
- **Price Statistics**: View average, min, and max prices
- **Buy vs Sell Comparison**: See both buy and sell price trends

Features:
- Real-time chart updates
- Responsive design
- Price formatting in Vietnamese Dong
- Hover tooltips for detailed price information

### 3. Use the API Directly

```bash
# Crawl data
curl "http://localhost:3000/api/crawler/run?startDate=2026-01-01&endDate=2026-01-05"

# Get prices for a specific date
curl "http://localhost:3000/api/prices?date=2026-01-01"

# Get prices for a date range
curl "http://localhost:3000/api/prices?startDate=2026-01-01&endDate=2026-01-05"

# Get all available dates
curl "http://localhost:3000/api/prices?action=dates"
```

## Example: Initial Data Load

```bash
# Load all data from 2026-01-01 to today
pnpm crawl -- --start 2026-01-01 --end $(date +%Y-%m-%d)
```

This will:
1. Crawl each date from 2026-01-01 to today
2. Store all gold prices in the SQLite database
3. Show progress for each date
4. Report success/failure statistics

## Database Schema

The `gold_prices` table contains:
- **id**: Auto-increment primary key
- **date**: Date of the price (YYYY-MM-DD)
- **gold_type**: Type of gold (e.g., "Vàng miếng SJC")
- **buy_price**: Buy price in VNĐ
- **sell_price**: Sell price in VNĐ (nullable)
- **created_at**: Timestamp when record was inserted

## Gold Types Tracked

- Vàng miếng SJC
- Nhẫn tròn Phú Quý 999.9
- Phú Quý 1 Lượng 999.9
- Phú quý 1 lượng 99.9
- Vàng trang sức (999.9, 999, 99, 98)
- Vàng phi SJC (999.9, 999.0)
- Bạc thỏi Phú Quý 999
- Đồng bạc mỹ nghệ 999

## Query the Database Directly

```bash
# Connect to SQLite database
sqlite3 gold_prices.db

# Example queries:
sqlite> SELECT * FROM gold_prices WHERE date = '2026-01-01';
sqlite> SELECT DISTINCT gold_type FROM gold_prices;
sqlite> SELECT date, COUNT(*) as count FROM gold_prices GROUP BY date;
sqlite> .quit
```

## Notes

- The crawler adds a 500ms delay between requests to be respectful to the server
- Duplicate entries (same date + gold_type) are automatically replaced
- The database file is excluded from git (added to .gitignore)
- All prices are in Vietnamese Dong (VNĐ)

## Next Steps

You can extend this project by:
1. Adding price trend analysis
2. Creating charts and visualizations
3. Setting up price alerts
4. Adding export functionality (CSV, Excel)
5. Creating a scheduled crawler (cron job)

Enjoy analyzing gold prices!
