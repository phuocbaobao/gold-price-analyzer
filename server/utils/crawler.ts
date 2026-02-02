import * as cheerio from 'cheerio';
import type { GoldPrice } from './database';

export async function crawlGoldPrice(date: string): Promise<GoldPrice[]> {
  const url = `https://phuquygroup.vn/XemLai?date=${date}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const html = await response.text();
    const $ = cheerio.load(html);
    
    const prices: GoldPrice[] = [];
    
    // Find the table with gold prices
    $('table tbody tr').each((_, element) => {
      const $row = $(element);
      const cells = $row.find('td');
      
      if (cells.length >= 3) {
        const goldType = $(cells[0]).text().trim();
        const buyPriceText = $(cells[1]).text().trim().replace(/,/g, '');
        const sellPriceText = $(cells[2]).text().trim().replace(/,/g, '');
        
        const buyPrice = parseFloat(buyPriceText);
        const sellPrice = sellPriceText ? parseFloat(sellPriceText) : null;
        
        if (goldType && !isNaN(buyPrice)) {
          prices.push({
            date,
            gold_type: goldType,
            buy_price: buyPrice,
            sell_price: sellPrice
          });
        }
      }
    });
    
    return prices;
  } catch (error) {
    console.error(`Error crawling data for ${date}:`, error);
    return [];
  }
}

export function generateDateRange(startDate: string, endDate: string): string[] {
  const dates: string[] = [];
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    dates.push(d.toISOString().split('T')[0]);
  }
  
  return dates;
}

export function formatDateForUrl(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toISOString().split('T')[0];
}
