# Gold Price Analyzer

A Nuxt 3 application for crawling and analyzing gold prices from [Phú Quý Group](https://phuquygroup.vn). The application crawls historical gold prices and stores them in a local SQLite database for analysis.

## Features

- 🕷️ Web crawler for gold prices from phuquygroup.vn
- 💾 SQLite database for local storage
- 📊 Web UI for viewing and managing data
- 📈 Interactive line chart visualization with price statistics
- 🖥️ CLI tool for batch crawling
- 📅 Date range support (from 2026-01-01 to today)
- 📊 Multiple gold types tracking
- 🔄 Real-time chart updates with customizable date ranges

## Setup

Install dependencies:

```bash
pnpm install
```

## Usage

### Web Interface

Start the development server:

```bash
pnpm dev
```

Visit `http://localhost:3000` to access the web interface where you can:
- **Home Page**: Crawl gold prices, view prices for specific dates, see available dates
- **Chart Page**: Visualize gold price trends with interactive line charts
  - Select different gold types
  - Customize date ranges
  - View price statistics (average, min, max)
  - Compare buy vs sell prices over time

### CLI Tool

Crawl gold prices using the command line:

```bash
# Crawl from default date (2026-01-01) to today
pnpm crawl

# Crawl for specific date range
pnpm crawl -- --start 2026-01-01 --end 2026-01-31

# Show help
pnpm crawl -- --help
```

### API Endpoints

The application provides the following API endpoints:

#### Crawl gold prices
```
GET /api/crawler/run?startDate=2026-01-01&endDate=2026-02-02
```

#### Get prices for a specific date
```
GET /api/prices?date=2026-01-01
```

#### Get prices for a date range
```
GET /api/prices?startDate=2026-01-01&endDate=2026-01-31
```

#### Get all available dates
```
GET /api/prices?action=dates
```

## Database

The application uses SQLite to store gold prices locally. The database file `gold_prices.db` is created in the project root directory.

### Database Schema

```sql
CREATE TABLE gold_prices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  date TEXT NOT NULL,
  gold_type TEXT NOT NULL,
  buy_price REAL NOT NULL,
  sell_price REAL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(date, gold_type)
)
```

## Gold Types Tracked

The crawler tracks the following gold types:
- Vàng miếng SJC
- Nhẫn tròn Phú Quý 999.9
- Phú Quý 1 Lượng 999.9
- Phú quý 1 lượng 99.9
- Vàng trang sức (various purities: 999.9, 999, 99, 98)
- Vàng 999.9 phi SJC
- Vàng 999.0 phi SJC
- Bạc thỏi Phú Quý 999
- Đồng bạc mỹ nghệ 999

## Development

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Tech Stack

- **Framework**: Nuxt 3
- **Language**: TypeScript
- **Database**: SQLite (better-sqlite3)
- **Web Scraping**: Cheerio
- **Charts**: Chart.js + vue-chartjs
- **Package Manager**: pnpm

## License

MIT
