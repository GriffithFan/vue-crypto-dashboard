<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import type { TooltipItem } from 'chart.js'
import { cryptoApi } from '@/services/api'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const props = defineProps<{
  coinId: string
  initialDays?: number
}>()

const selectedDays = ref(props.initialDays ?? 7)
const isLoading = ref(true)
const priceData = ref<{ labels: string[]; prices: number[] }>({ labels: [], prices: [] })
const priceChange = ref(0)

const dayOptions = [
  { label: '24h', value: 1 },
  { label: '7d', value: 7 },
  { label: '30d', value: 30 },
  { label: '90d', value: 90 },
]

async function fetchChartData() {
  isLoading.value = true
  try {
    const data = await cryptoApi.getCoinHistory(props.coinId, selectedDays.value)
    
    const labels = data.prices.map(([timestamp]) => {
      const date = new Date(timestamp)
      if (selectedDays.value === 1) {
        return date.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })
      }
      return date.toLocaleDateString('es', { month: 'short', day: 'numeric' })
    })
    
    const prices = data.prices.map(([, price]) => price)
    
    priceData.value = { labels, prices }
    
    const firstPrice = prices[0]
    const lastPrice = prices[prices.length - 1]
    if (firstPrice !== undefined && lastPrice !== undefined && firstPrice !== 0) {
      priceChange.value = ((lastPrice - firstPrice) / firstPrice) * 100
    }
  } catch (error) {
    console.error('Error fetching chart data:', error)
  } finally {
    isLoading.value = false
  }
}

const chartData = ref({
  labels: [] as string[],
  datasets: [{
    label: 'Precio USD',
    data: [] as number[],
    borderColor: '#6366f1',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    borderWidth: 2,
    fill: true,
    tension: 0.4,
    pointRadius: 0,
    pointHoverRadius: 4,
    pointHoverBackgroundColor: '#6366f1',
  }],
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    intersect: false,
    mode: 'index' as const,
  },
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      backgroundColor: '#1e293b',
      titleColor: '#f1f5f9',
      bodyColor: '#94a3b8',
      borderColor: '#334155',
      borderWidth: 1,
      padding: 12,
      displayColors: false,
      callbacks: {
        label: (context: TooltipItem<'line'>) => {
          const valor = context.parsed.y
          if (valor === null || valor === undefined) return ''
          return `$${valor.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
        },
      },
    },
  },
  scales: {
    x: {
      display: true,
      grid: {
        display: false,
      },
      ticks: {
        color: '#64748b',
        maxTicksLimit: 6,
      },
    },
    y: {
      display: true,
      grid: {
        color: '#334155',
      },
      ticks: {
        color: '#64748b',
        callback: (value: number | string) => {
          const numValue = typeof value === 'string' ? parseFloat(value) : value
          return `$${numValue.toLocaleString()}`
        },
      },
    },
  },
}

watch(priceData, (newData) => {
  const [datasetBase] = chartData.value.datasets
  if (!datasetBase) return
  const color = priceChange.value >= 0 ? '#10b981' : '#ef4444'
  chartData.value = {
    labels: newData.labels,
    datasets: [{
      ...datasetBase,
      data: newData.prices,
      borderColor: color,
      backgroundColor: priceChange.value >= 0 
        ? 'rgba(16, 185, 129, 0.1)' 
        : 'rgba(239, 68, 68, 0.1)',
    }],
  }
})

watch(selectedDays, () => {
  fetchChartData()
})

onMounted(() => {
  fetchChartData()
})
</script>

<template>
  <div class="crypto-card">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-semibold text-white">Historial de Precio</h3>
      <div class="flex gap-1">
        <button
          v-for="option in dayOptions"
          :key="option.value"
          @click="selectedDays = option.value"
          class="px-3 py-1 text-sm rounded-lg transition-colors"
          :class="selectedDays === option.value 
            ? 'bg-indigo-600 text-white' 
            : 'bg-slate-700 text-slate-400 hover:text-white'"
        >
          {{ option.label }}
        </button>
      </div>
    </div>
    
    <div class="h-64 relative">
      <div v-if="isLoading" class="absolute inset-0 flex items-center justify-center">
        <div class="animate-spin rounded-full h-8 w-8 border-2 border-indigo-500 border-t-transparent"></div>
      </div>
      <Line
        v-else
        :data="chartData"
        :options="chartOptions"
      />
    </div>
  </div>
</template>
