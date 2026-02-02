#!/usr/bin/env node

import { crawlGoldPrice, generateDateRange } from '../server/utils/crawler.ts';
import { insertGoldPrice, getDatabase, closeDatabase } from '../server/utils/database.ts';

async function main() {
  const args = process.argv.slice(2);
  
  let startDate = '2026-01-01';
  let endDate = new Date().toISOString().split('T')[0];
  
  // Parse command line arguments
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--start' && args[i + 1]) {
      startDate = args[i + 1];
      i++;
    } else if (args[i] === '--end' && args[i + 1]) {
      endDate = args[i + 1];
      i++;
    } else if (args[i] === '--help' || args[i] === '-h') {
      console.log(`
Gold Price Crawler CLI

Usage:
  npm run crawl [-- [options]]

Options:
  --start <date>    Start date in YYYY-MM-DD format (default: 2026-01-01)
  --end <date>      End date in YYYY-MM-DD format (default: today)
  --help, -h        Show this help message

Examples:
  npm run crawl
  npm run crawl -- --start 2026-01-01 --end 2026-01-31
      `);
      process.exit(0);
    }
  }
  
  console.log(`Starting gold price crawler...`);
  console.log(`Date range: ${startDate} to ${endDate}`);
  console.log('');
  
  // Initialize database
  getDatabase();
  
  const dates = generateDateRange(startDate, endDate);
  let totalRecords = 0;
  let successfulDates = 0;
  let failedDates: string[] = [];
  
  for (let i = 0; i < dates.length; i++) {
    const date = dates[i];
    const progress = `[${i + 1}/${dates.length}]`;
    
    process.stdout.write(`${progress} Crawling ${date}... `);
    
    try {
      const prices = await crawlGoldPrice(date);
      
      if (prices.length > 0) {
        for (const price of prices) {
          try {
            insertGoldPrice(price);
            totalRecords++;
          } catch (error) {
            console.error(`\nError inserting price:`, error);
          }
        }
        console.log(`✓ Found ${prices.length} records`);
        successfulDates++;
      } else {
        console.log(`✗ No data`);
        failedDates.push(date);
      }
      
      // Add delay to avoid overwhelming the server
      if (i < dates.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    } catch (error) {
      console.log(`✗ Error`);
      console.error(`Error crawling ${date}:`, error);
      failedDates.push(date);
    }
  }
  
  console.log('');
  console.log('='.repeat(50));
  console.log('Crawling completed!');
  console.log(`Total dates processed: ${dates.length}`);
  console.log(`Successful dates: ${successfulDates}`);
  console.log(`Failed dates: ${failedDates.length}`);
  console.log(`Total records inserted: ${totalRecords}`);
  
  if (failedDates.length > 0) {
    console.log(`\nFailed dates: ${failedDates.join(', ')}`);
  }
  
  closeDatabase();
}

main().catch(console.error);
