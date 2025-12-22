<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { cryptoApi } from '@/services/api'
import { useCryptoFormatter } from '@/composables'

const { formatMarketCap, formatPercentage } = useCryptoFormatter()

const globalData = ref<{
  total_market_cap: number
  total_volume: number
  btc_dominance: number
  market_cap_change_24h: number
} | null>(null)

const isLoading = ref(true)

onMounted(async () => {
  try {
    const response = await cryptoApi.getGlobalData()
    globalData.value = {
      total_market_cap: response.data.total_market_cap.usd,
      total_volume: response.data.total_volume.usd,
      btc_dominance: response.data.market_cap_percentage.btc,
      market_cap_change_24h: response.data.market_cap_change_percentage_24h_usd,
    }
  } catch (error) {
    console.error('Error fetching global data:', error)
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
    <div class="crypto-card text-center">
      <p class="text-slate-400 text-sm mb-1">Market Cap Total</p>
      <div v-if="isLoading" class="h-6 bg-slate-700 rounded animate-pulse"></div>
      <p v-else class="text-white font-semibold text-lg">
        {{ globalData ? formatMarketCap(globalData.total_market_cap) : 'N/A' }}
      </p>
    </div>
    
    <div class="crypto-card text-center">
      <p class="text-slate-400 text-sm mb-1">Volumen 24h</p>
      <div v-if="isLoading" class="h-6 bg-slate-700 rounded animate-pulse"></div>
      <p v-else class="text-white font-semibold text-lg">
        {{ globalData ? formatMarketCap(globalData.total_volume) : 'N/A' }}
      </p>
    </div>
    
    <div class="crypto-card text-center">
      <p class="text-slate-400 text-sm mb-1">Dominancia BTC</p>
      <div v-if="isLoading" class="h-6 bg-slate-700 rounded animate-pulse"></div>
      <p v-else class="text-white font-semibold text-lg">
        {{ globalData ? `${globalData.btc_dominance.toFixed(1)}%` : 'N/A' }}
      </p>
    </div>
    
    <div class="crypto-card text-center">
      <p class="text-slate-400 text-sm mb-1">Cambio 24h</p>
      <div v-if="isLoading" class="h-6 bg-slate-700 rounded animate-pulse"></div>
      <p
        v-else
        class="font-semibold text-lg"
        :class="(globalData?.market_cap_change_24h ?? 0) >= 0 ? 'text-emerald-400' : 'text-red-400'"
      >
        {{ globalData ? formatPercentage(globalData.market_cap_change_24h) : 'N/A' }}
      </p>
    </div>
  </div>
</template>
