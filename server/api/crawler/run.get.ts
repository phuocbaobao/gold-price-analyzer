import { crawlGoldPrice, generateDateRange } from '#imports';
import { insertGoldPrice } from '#imports';

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const startDate = query.startDate as string || '2026-01-01';
  const endDate = query.endDate as string || new Date().toISOString().split('T')[0];
  
  try {
    const dates = generateDateRange(startDate, endDate);
    let totalRecords = 0;
    let successfulDates = 0;
    let failedDates: string[] = [];
    
    // Crawl data for each date
    for (const date of dates) {
      console.log(`Crawling data for ${date}...`);
      const prices = await crawlGoldPrice(date);
      
      if (prices.length > 0) {
        // Insert into database
        for (const price of prices) {
          try {
            insertGoldPrice(price);
            totalRecords++;
          } catch (error) {
            console.error(`Error inserting price for ${date}:`, error);
          }
        }
        successfulDates++;
      } else {
        failedDates.push(date);
      }
      
      // Add a small delay to avoid overwhelming the server
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    return {
      success: true,
      message: `Crawled ${successfulDates} dates successfully`,
      totalRecords,
      totalDates: dates.length,
      successfulDates,
      failedDates
    };
  } catch (error) {
    console.error('Error in crawl endpoint:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
});
