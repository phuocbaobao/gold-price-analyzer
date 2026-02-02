<template>
  <div class="container">
    <h1>Gold Price Analyzer - Home</h1>
    
    <div class="nav-links">
      <NuxtLink to="/chart" class="nav-button">📈 View Price Chart</NuxtLink>
    </div>
    
    <div class="section">
      <h2>Crawl Gold Prices</h2>
      <div class="form-group">
        <label>Start Date:</label>
        <input v-model="startDate" type="date" />
      </div>
      <div class="form-group">
        <label>End Date:</label>
        <input v-model="endDate" type="date" />
      </div>
      <button @click="crawlData" :disabled="isCrawling" class="btn btn-primary">
        {{ isCrawling ? 'Crawling...' : 'Start Crawling' }}
      </button>
      
      <div v-if="crawlResult" class="result">
        <h3>Crawl Results:</h3>
        <p>Total Dates: {{ crawlResult.totalDates }}</p>
        <p>Successful Dates: {{ crawlResult.successfulDates }}</p>
        <p>Total Records: {{ crawlResult.totalRecords }}</p>
        <p v-if="crawlResult.failedDates?.length">
          Failed Dates: {{ crawlResult.failedDates.join(', ') }}
        </p>
      </div>
    </div>

    <div class="section">
      <h2>View Gold Prices</h2>
      <div class="form-group">
        <label>Select Date:</label>
        <input v-model="viewDate" type="date" />
      </div>
      <button @click="viewPrices" class="btn btn-secondary">View Prices</button>
      
      <div v-if="prices.length > 0" class="prices-table">
        <h3>Prices for {{ viewDate }}</h3>
        <table>
          <thead>
            <tr>
              <th>Gold Type</th>
              <th>Buy Price (VNĐ)</th>
              <th>Sell Price (VNĐ)</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="price in prices" :key="price.id">
              <td>{{ price.gold_type }}</td>
              <td>{{ formatPrice(price.buy_price) }}</td>
              <td>{{ price.sell_price ? formatPrice(price.sell_price) : '-' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="section">
      <h2>Available Dates</h2>
      <button @click="loadDates" class="btn btn-secondary">Load Available Dates</button>
      <div v-if="availableDates.length > 0" class="dates-list">
        <p>Total dates with data: {{ availableDates.length }}</p>
        <div class="dates-grid">
          <span v-for="date in availableDates.slice(0, 20)" :key="date" class="date-tag">
            {{ date }}
          </span>
          <span v-if="availableDates.length > 20">... and {{ availableDates.length - 20 }} more</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const startDate = ref('2026-01-01');
const endDate = ref(new Date().toISOString().split('T')[0]);
const viewDate = ref(new Date().toISOString().split('T')[0]);
const isCrawling = ref(false);
const crawlResult = ref<any>(null);
const prices = ref<any[]>([]);
const availableDates = ref<string[]>([]);

const crawlData = async () => {
  isCrawling.value = true;
  crawlResult.value = null;
  
  try {
    const response = await $fetch('/api/crawler/run', {
      params: {
        startDate: startDate.value,
        endDate: endDate.value
      }
    });
    crawlResult.value = response;
  } catch (error) {
    console.error('Error crawling data:', error);
    alert('Error crawling data. Check console for details.');
  } finally {
    isCrawling.value = false;
  }
};

const viewPrices = async () => {
  try {
    const response = await $fetch('/api/prices', {
      params: {
        date: viewDate.value
      }
    }) as any;
    
    if (response.success) {
      prices.value = response.prices;
    } else {
      alert('Error fetching prices: ' + response.error);
    }
  } catch (error) {
    console.error('Error fetching prices:', error);
    alert('Error fetching prices. Check console for details.');
  }
};

const loadDates = async () => {
  try {
    const response = await $fetch('/api/prices', {
      params: {
        action: 'dates'
      }
    }) as any;
    
    if (response.success) {
      availableDates.value = response.dates;
    }
  } catch (error) {
    console.error('Error loading dates:', error);
  }
};

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN').format(price);
};
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

h1 {
  color: #333;
  margin-bottom: 30px;
}

.nav-links {
  margin-bottom: 30px;
  display: flex;
  gap: 15px;
}

.nav-button {
  display: inline-block;
  padding: 12px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: bold;
  font-size: 16px;
  transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.nav-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(0,0,0,0.15);
}

.section {
  background: #f9f9f9;
  padding: 20px;
  margin-bottom: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

h2 {
  color: #555;
  margin-bottom: 20px;
  font-size: 1.5em;
}

.form-group {
  margin-bottom: 15px;
}

label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
  color: #666;
}

input[type="date"] {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  width: 200px;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: bold;
  transition: background-color 0.3s;
}

.btn-primary {
  background-color: #4CAF50;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background-color: #45a049;
}

.btn-primary:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.btn-secondary {
  background-color: #2196F3;
  color: white;
}

.btn-secondary:hover {
  background-color: #0b7dda;
}

.result {
  margin-top: 20px;
  padding: 15px;
  background: #e8f5e9;
  border-radius: 4px;
  border-left: 4px solid #4CAF50;
}

.result h3 {
  margin-top: 0;
  color: #2e7d32;
}

.result p {
  margin: 8px 0;
  color: #333;
}

.prices-table {
  margin-top: 20px;
}

table {
  width: 100%;
  border-collapse: collapse;
  background: white;
}

th, td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

th {
  background-color: #4CAF50;
  color: white;
  font-weight: bold;
}

tr:hover {
  background-color: #f5f5f5;
}

.dates-list {
  margin-top: 15px;
}

.dates-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 10px;
}

.date-tag {
  background: #2196F3;
  color: white;
  padding: 5px 10px;
  border-radius: 4px;
  font-size: 12px;
}
</style>
