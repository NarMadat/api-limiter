<template>
  <div class="app">
    <h1>Load Testing Service</h1>
    
    <div class="form">
      <div class="field">
        <label>Request Count:</label>
        <input v-model.number="requestsCount" type="number" :disabled="isRunning" />
      </div>
      
      <div class="field">
        <label>Delay (ms):</label>
        <input v-model.number="delayMs" type="number" :disabled="isRunning" />
      </div>
      
      <button @click="startTest" :disabled="isRunning">
        {{ isRunning ? 'Running...' : 'Start Load Test' }}
      </button>
    </div>

    <div class="stats" v-if="stats.total > 0">
      <h2>Test Results</h2>
      <div class="stat-item">
        <span>Total Requests: {{ stats.total }}</span>
      </div>
      <div class="stat-item">
        <span>Sent: {{ stats.sent }}</span>
      </div>
      <div class="stat-item">
        <span>Success: {{ stats.success }}</span>
      </div>
      <div class="stat-item">
        <span>Errors: {{ stats.errors }}</span>
      </div>
      <div class="stat-item">
        <span>Elapsed Time: {{ elapsedTime }}s</span>
      </div>
      <div class="stat-item">
        <span>Avg Response Time: {{ avgResponseTime }}ms</span>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'App',
  data() {
    return {
      requestsCount: 100,
      delayMs: 10,
      isRunning: false,
      stats: {
        total: 0,
        sent: 0,
        success: 0,
        errors: 0
      },
      startTime: null,
      elapsedTime: 0,
      responseTimes: [],
      timer: null
    }
  },
  computed: {
    avgResponseTime() {
      if (this.responseTimes.length === 0) return 0;
      const sum = this.responseTimes.reduce((a, b) => a + b, 0);
      return Math.round(sum / this.responseTimes.length);
    }
  },
  methods: {
    async startTest() {
      this.isRunning = true;
      this.resetStats();
      this.startTime = Date.now();
      
      this.timer = setInterval(() => {
        this.elapsedTime = Math.round((Date.now() - this.startTime) / 1000);
      }, 1000);

      this.stats.total = this.requestsCount;
      
      for (let i = 0; i < this.requestsCount; i++) {
        this.sendRequest();
        
        if (this.delayMs > 0 && i < this.requestsCount - 1) {
          await this.delay(this.delayMs);
        }
      }
    },

    async sendRequest() {
      this.stats.sent++;
      const requestStart = Date.now();
      
      try {
        await axios.get('http://localhost:3000/items', {
          params: {
            limit: Math.floor(Math.random() * 50) + 1,
            offset: Math.floor(Math.random() * 1000)
          }
        });
        
        const responseTime = Date.now() - requestStart;
        this.responseTimes.push(responseTime);
        this.stats.success++;
      } catch (error) {
        this.stats.errors++;
      }
      
      if (this.stats.sent >= this.stats.total) {
        this.finishTest();
      }
    },

    finishTest() {
      this.isRunning = false;
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
    },

    resetStats() {
      this.stats = { total: 0, sent: 0, success: 0, errors: 0 };
      this.responseTimes = [];
      this.elapsedTime = 0;
    },

    delay(ms) {
      return new Promise(resolve => setTimeout(resolve, ms));
    }
  }
}
</script>

<style>
.app {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

.form {
  background: #f5f5f5;
  padding: 20px;
  border-radius: 8px;
  margin: 20px 0;
}

.field {
  margin: 10px 0;
}

.field label {
  display: inline-block;
  width: 120px;
  font-weight: bold;
}

.field input {
  padding: 8px;
  width: 200px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  background: #007bff;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  margin-top: 10px;
}

button:disabled {
  background: #6c757d;
  cursor: not-allowed;
}

.stats {
  background: #e9ecef;
  padding: 20px;
  border-radius: 8px;
  margin: 20px 0;
}

.stat-item {
  margin: 10px 0;
  font-size: 16px;
}

.stat-item span {
  font-weight: bold;
}
</style>