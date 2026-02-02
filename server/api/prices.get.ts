import { getGoldPricesByDate, getGoldPricesByDateRange, getAllDates } from '#imports';

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  
  try {
    // Get all available dates
    if (query.action === 'dates') {
      const dates = getAllDates();
      return {
        success: true,
        dates
      };
    }
    
    // Get prices by date
    if (query.date) {
      const prices = getGoldPricesByDate(query.date as string);
      return {
        success: true,
        date: query.date,
        prices
      };
    }
    
    // Get prices by date range
    if (query.startDate && query.endDate) {
      const prices = getGoldPricesByDateRange(
        query.startDate as string, 
        query.endDate as string
      );
      return {
        success: true,
        startDate: query.startDate,
        endDate: query.endDate,
        prices
      };
    }
    
    return {
      success: false,
      error: 'Please provide either date, or startDate and endDate, or action=dates'
    };
  } catch (error) {
    console.error('Error in prices endpoint:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
});
