import Database from 'better-sqlite3';
import { join } from 'path';

export interface GoldPrice {
  id?: number;
  date: string;
  gold_type: string;
  buy_price: number;
  sell_price: number | null;
  created_at?: string;
}

let db: Database.Database | null = null;

export function getDatabase() {
  if (!db) {
    const dbPath = join(process.cwd(), 'gold_prices.db');
    db = new Database(dbPath);
    
    // Create table if not exists
    db.exec(`
      CREATE TABLE IF NOT EXISTS gold_prices (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date TEXT NOT NULL,
        gold_type TEXT NOT NULL,
        buy_price REAL NOT NULL,
        sell_price REAL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(date, gold_type)
      )
    `);
    
    // Create index for faster queries
    db.exec(`
      CREATE INDEX IF NOT EXISTS idx_date ON gold_prices(date);
      CREATE INDEX IF NOT EXISTS idx_gold_type ON gold_prices(gold_type);
    `);
  }
  
  return db;
}

export function insertGoldPrice(price: GoldPrice) {
  // Check if we should use JSON instead (for Vercel deployment)
  if (process.env.USE_JSON_DB === 'true') {
    const { insertGoldPriceJSON } = require('./database-json');
    return insertGoldPriceJSON(price);
  }
  
  const db = getDatabase();
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO gold_prices (date, gold_type, buy_price, sell_price)
    VALUES (?, ?, ?, ?)
  `);
  
  return stmt.run(price.date, price.gold_type, price.buy_price, price.sell_price);
}

export function getGoldPricesByDate(date: string): GoldPrice[] {
  // Check if we should use JSON instead (for Vercel deployment)
  if (process.env.USE_JSON_DB === 'true') {
    const { getGoldPricesByDateJSON } = require('./database-json');
    return getGoldPricesByDateJSON(date);
  }
  
  const db = getDatabase();
  const stmt = db.prepare(`
    SELECT * FROM gold_prices WHERE date = ? ORDER BY id
  `);
  
  return stmt.all(date) as GoldPrice[];
}

export function getGoldPricesByDateRange(startDate: string, endDate: string): GoldPrice[] {
  // Check if we should use JSON instead (for Vercel deployment)
  if (process.env.USE_JSON_DB === 'true') {
    const { getGoldPricesByDateRangeJSON } = require('./database-json');
    return getGoldPricesByDateRangeJSON(startDate, endDate);
  }
  
  const db = getDatabase();
  const stmt = db.prepare(`
    SELECT * FROM gold_prices 
    WHERE date >= ? AND date <= ? 
    ORDER BY date, id
  `);
  
  return stmt.all(startDate, endDate) as GoldPrice[];
}

export function getAllDates(): string[] {
  // Check if we should use JSON instead (for Vercel deployment)
  if (process.env.USE_JSON_DB === 'true') {
    const { getAllDatesJSON } = require('./database-json');
    return getAllDatesJSON();
  }
  
  const db = getDatabase();
  const stmt = db.prepare(`
    SELECT DISTINCT date FROM gold_prices ORDER BY date DESC
  `);
  
  return stmt.all().map((row: any) => row.date);
}

export function closeDatabase() {
  if (db) {
    db.close();
    db = null;
  }
}
