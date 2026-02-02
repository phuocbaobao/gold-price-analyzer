#!/usr/bin/env node

import { getDatabase } from '../server/utils/database.ts';
import fs from 'fs';
import path from 'path';

async function exportData() {
  console.log('Exporting SQLite data to JSON...');
  
  try {
    const db = getDatabase();
    const stmt = db.prepare('SELECT * FROM gold_prices ORDER BY date, id');
    const prices = stmt.all();
    
    const data = {
      prices: prices,
      exported_at: new Date().toISOString(),
      total_records: prices.length
    };
    
    const outputDir = path.join(process.cwd(), 'data');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    const outputFile = path.join(outputDir, 'gold_prices.json');
    fs.writeFileSync(outputFile, JSON.stringify(data, null, 2));
    
    console.log(`✓ Exported ${prices.length} records to ${outputFile}`);
    console.log(`✓ Date range: ${data.prices[0]?.date} to ${data.prices[data.prices.length - 1]?.date}`);
  } catch (error) {
    console.error('Error exporting data:', error);
    process.exit(1);
  }
}

exportData();
