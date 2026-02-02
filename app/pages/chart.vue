<template>
  <div class="container">
    <div class="header">
      <NuxtLink to="/" class="back-link">← Back to Home</NuxtLink>
      <h1>📈 Gold Price Chart</h1>
    </div>

    <div class="controls">
      <div class="control-group">
        <label>Gold Type:</label>
        <select v-model="selectedGoldType" @change="loadChartData">
          <option v-for="type in goldTypes" :key="type" :value="type">
            {{ type }}
          </option>
        </select>
      </div>

      <div class="control-group">
        <label>Start Date:</label>
        <input v-model="startDate" type="date" @change="loadChartData" />
      </div>

      <div class="control-group">
        <label>End Date:</label>
        <input v-model="endDate" type="date" @change="loadChartData" />
      </div>

      <button @click="loadChartData" class="btn btn-refresh">
        🔄 Refresh Chart
      </button>
    </div>

    <div v-if="loading" class="loading">Loading chart data...</div>

    <div v-if="!loading && chartData" class="chart-container">
      <Line :data="chartData" :options="chartOptions" />
    </div>

    <div v-if="!loading && priceStats" class="stats">
      <h3>Price Statistics for {{ selectedGoldType }}</h3>
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">Average Buy Price</div>
          <div class="stat-value">{{ formatPrice(priceStats.avgBuy) }}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Average Sell Price</div>
          <div class="stat-value">{{ formatPrice(priceStats.avgSell) }}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Min Buy Price</div>
          <div class="stat-value">{{ formatPrice(priceStats.minBuy) }}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Max Buy Price</div>
          <div class="stat-value">{{ formatPrice(priceStats.maxBuy) }}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Min Sell Price</div>
          <div class="stat-value">{{ formatPrice(priceStats.minSell) }}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Max Sell Price</div>
          <div class="stat-value">{{ formatPrice(priceStats.maxSell) }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Line } from 'vue-chartjs';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface PriceData {
  date: string;
  gold_type: string;
  buy_price: number;
  sell_price: number;
}

const selectedGoldType = ref('Vàng miếng SJC');
const goldTypes = ref<string[]>([]);
const startDate = ref('2026-01-01');
const endDate = ref(new Date().toISOString().split('T')[0]);
const loading = ref(true);
const chartData = ref<any>(null);
const priceStats = ref<any>(null);

const chartOptions: ChartOptions<'line'> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top',
    },
    title: {
      display: true,
      text: 'Gold Price Trend',
      font: {
        size: 18
      }
    },
    tooltip: {
      callbacks: {
        label: function(context) {
          let label = context.dataset.label || '';
          if (label) {
            label += ': ';
          }
          if (context.parsed.y !== null) {
            label += new Intl.NumberFormat('vi-VN').format(context.parsed.y) + ' VNĐ';
          }
          return label;
        }
      }
    }
  },
  scales: {
    y: {
      beginAtZero: false,
      ticks: {
        callback: function(value) {
          return new Intl.NumberFormat('vi-VN', {
            notation: 'compact',
            compactDisplay: 'short'
          }).format(value as number) + ' VNĐ';
        }
      }
    }
  }
};

const loadGoldTypes = async () => {
  try {
    const response = await $fetch('/api/prices', {
      params: {
        date: startDate.value
      }
    }) as any;

    if (response.success && response.prices) {
      goldTypes.value = [...new Set(response.prices.map((p: PriceData) => p.gold_type))];
      if (goldTypes.value.length > 0 && !goldTypes.value.includes(selectedGoldType.value)) {
        selectedGoldType.value = goldTypes.value[0];
      }
    }
  } catch (error) {
    console.error('Error loading gold types:', error);
  }
};

const loadChartData = async () => {
  loading.value = true;

  try {
    const response = await $fetch('/api/prices', {
      params: {
        startDate: startDate.value,
        endDate: endDate.value
      }
    }) as any;

    if (response.success && response.prices) {
      const filteredPrices = response.prices
        .filter((p: PriceData) => p.gold_type === selectedGoldType.value)
        .sort((a: PriceData, b: PriceData) => a.date.localeCompare(b.date));

      const dates = filteredPrices.map((p: PriceData) => p.date);
      const buyPrices = filteredPrices.map((p: PriceData) => p.buy_price);
      const sellPrices = filteredPrices.map((p: PriceData) => p.sell_price);

      chartData.value = {
        labels: dates,
        datasets: [
          {
            label: 'Buy Price (Mua vào)',
            data: buyPrices,
            borderColor: 'rgb(255, 99, 132)',
            backgroundColor: 'rgba(255, 99, 132, 0.5)',
            tension: 0.1
          },
          {
            label: 'Sell Price (Bán ra)',
            data: sellPrices,
            borderColor: 'rgb(54, 162, 235)',
            backgroundColor: 'rgba(54, 162, 235, 0.5)',
            tension: 0.1
          }
        ]
      };

      // Calculate statistics
      if (buyPrices.length > 0) {
        priceStats.value = {
          avgBuy: buyPrices.reduce((a: number, b: number) => a + b, 0) / buyPrices.length,
          avgSell: sellPrices.filter((p: number) => p != null).reduce((a: number, b: number) => a + b, 0) / sellPrices.filter((p: number) => p != null).length,
          minBuy: Math.min(...buyPrices),
          maxBuy: Math.max(...buyPrices),
          minSell: Math.min(...sellPrices.filter((p: number) => p != null)),
          maxSell: Math.max(...sellPrices.filter((p: number) => p != null))
        };
      }
    }
  } catch (error) {
    console.error('Error loading chart data:', error);
  } finally {
    loading.value = false;
  }
};

const formatPrice = (price: number) => {
  if (!price || isNaN(price)) return '-';
  return new Intl.NumberFormat('vi-VN').format(price) + ' VNĐ';
};

// Load data on mount
onMounted(async () => {
  await loadGoldTypes();
  await loadChartData();
});
</script>

<style scoped>
.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

.header {
  margin-bottom: 30px;
}

.back-link {
  display: inline-block;
  color: #2196F3;
  text-decoration: none;
  font-weight: bold;
  margin-bottom: 10px;
  transition: color 0.3s;
}

.back-link:hover {
  color: #0b7dda;
}

h1 {
  color: #333;
  margin: 10px 0;
}

.controls {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  align-items: flex-end;
  background: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 30px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.control-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.control-group label {
  font-weight: bold;
  color: #666;
  font-size: 14px;
}

.control-group select,
.control-group input[type="date"] {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  min-width: 200px;
  background: white;
}

.btn-refresh {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: bold;
  background-color: #4CAF50;
  color: white;
  transition: background-color 0.3s;
}

.btn-refresh:hover {
  background-color: #45a049;
}

.loading {
  text-align: center;
  padding: 40px;
  font-size: 18px;
  color: #666;
}

.chart-container {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  height: 500px;
  margin-bottom: 30px;
}

.stats {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.stats h3 {
  color: #333;
  margin-bottom: 20px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 15px;
}

.stat-card {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  border-left: 4px solid #4CAF50;
}

.stat-label {
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
  font-weight: bold;
}

.stat-value {
  font-size: 20px;
  color: #333;
  font-weight: bold;
}

@media (max-width: 768px) {
  .controls {
    flex-direction: column;
    align-items: stretch;
  }

  .control-group select,
  .control-group input[type="date"] {
    min-width: 100%;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
