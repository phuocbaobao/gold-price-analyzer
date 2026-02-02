import type { GoldPrice } from './database';
import fs from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data', 'gold_prices.json');

interface DataStore {
  prices: GoldPrice[];
}

let dataCache: DataStore | null = null;

function loadData(): DataStore {
  if (dataCache) return dataCache;

  try {
    // Try to load from JSON file
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf-8');
      dataCache = JSON.parse(data);
      return dataCache!;
    }
  } catch (error) {
    console.error('Error loading JSON data:', error);
  }

  // Return empty data if file doesn't exist
  return { prices: [] };
}

function saveData(data: DataStore) {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    dataCache = data;
  } catch (error) {
    console.error('Error saving JSON data:', error);
  }
}

export function insertGoldPriceJSON(price: GoldPrice) {
  const data = loadData();
  
  // Remove existing entry with same date and gold_type
  data.prices = data.prices.filter(
    p => !(p.date === price.date && p.gold_type === price.gold_type)
  );
  
  // Add new entry
  const newPrice = {
    ...price,
    id: data.prices.length + 1,
    created_at: new Date().toISOString()
  };
  data.prices.push(newPrice);
  
  saveData(data);
  return newPrice;
}

export function getGoldPricesByDateJSON(date: string): GoldPrice[] {
  const data = loadData();
  return data.prices.filter(p => p.date === date);
}

export function getGoldPricesByDateRangeJSON(startDate: string, endDate: string): GoldPrice[] {
  const data = loadData();
  return data.prices.filter(p => p.date >= startDate && p.date <= endDate)
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function getAllDatesJSON(): string[] {
  const data = loadData();
  const dates = [...new Set(data.prices.map(p => p.date))];
  return dates.sort().reverse();
}

export function exportToJSON() {
  const data = loadData();
  return data;
}
