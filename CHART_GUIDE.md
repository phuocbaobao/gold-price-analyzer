# Chart Visualization Guide

## Overview

The chart page (`/chart`) provides an interactive line chart visualization of gold price trends over time. It helps you analyze price movements, identify patterns, and compare buy vs sell prices.

## Features

### 1. Interactive Controls

The chart page includes several controls at the top:

- **Gold Type Selector**: Dropdown menu to select which gold type to visualize
  - Vàng miếng SJC
  - Nhẫn tròn Phú Quý 999.9
  - Phú Quý 1 Lượng 999.9
  - And 9+ more types

- **Date Range Filters**:
  - Start Date: Beginning of the date range
  - End Date: End of the date range
  - Automatically updates the chart when changed

- **Refresh Button**: Manually reload chart data

### 2. Line Chart Display

The chart shows two lines:
- **Red Line**: Buy Price (Mua vào) - The price you pay when buying
- **Blue Line**: Sell Price (Bán ra) - The price you receive when selling

Features:
- Hover over data points to see exact prices
- Zoom and pan capabilities
- Responsive design that adapts to screen size
- Y-axis formatted in Vietnamese Dong

### 3. Price Statistics

Below the chart, you'll find 6 key statistics:

1. **Average Buy Price**: Mean of all buy prices in the date range
2. **Average Sell Price**: Mean of all sell prices in the date range
3. **Min Buy Price**: Lowest buy price in the period
4. **Max Buy Price**: Highest buy price in the period
5. **Min Sell Price**: Lowest sell price in the period
6. **Max Sell Price**: Highest sell price in the period

All prices are formatted in Vietnamese Dong (VNĐ) with thousand separators.

## Usage Examples

### Example 1: View Weekly Trend

1. Navigate to `/chart`
2. Select "Vàng miếng SJC" from the gold type dropdown
3. Set Start Date to "2026-01-01"
4. Set End Date to "2026-01-07"
5. Click "Refresh Chart"

You'll see a 7-day trend of SJC gold prices with statistics.

### Example 2: Compare Gold Types

1. View chart for "Vàng miếng SJC"
2. Note the price range and trend
3. Switch to "Nhẫn tròn Phú Quý 999.9"
4. Compare the patterns

This helps you understand which gold types have more stable or volatile prices.

### Example 3: Identify Price Patterns

Look for:
- **Upward trends**: Prices consistently increasing
- **Downward trends**: Prices consistently decreasing
- **Volatility**: Large price swings
- **Stability**: Flat or minimal changes
- **Buy-Sell Spread**: Gap between buy and sell prices

## Tips for Analysis

1. **Look at longer periods** (30+ days) to identify meaningful trends
2. **Compare statistics** across different gold types
3. **Monitor the buy-sell spread** - smaller spreads may indicate better liquidity
4. **Check for outliers** - unusual spikes or drops may indicate data errors or market events
5. **Use the date range** to zoom into specific periods of interest

## Technical Details

- Chart library: Chart.js with vue-chartjs
- Real-time data loading from SQLite database
- Automatic formatting and scaling
- Mobile-responsive design
- Client-side rendering for fast interactions

## Keyboard Shortcuts

While on the chart page:
- Use arrow keys to navigate date inputs
- Tab to move between controls
- Enter to apply changes

## Troubleshooting

**Chart shows no data:**
- Ensure you have crawled data for the selected date range
- Check that the selected gold type exists in your database
- Verify the database has records: `sqlite3 gold_prices.db "SELECT COUNT(*) FROM gold_prices;"`

**Chart loads slowly:**
- Reduce the date range
- The chart may take a few seconds for large datasets (100+ days)

**Prices look incorrect:**
- Verify data in the database directly
- Re-crawl the specific dates if needed
- Check the original website for data accuracy

## Future Enhancements

Potential improvements you could add:
- Multiple gold types on the same chart
- Export chart as image (PNG/SVG)
- Candlestick charts for daily high/low
- Moving averages overlay
- Price change percentage indicators
- Comparison with previous periods
- Annotations for significant events
