<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { cryptoApi } from '@/services/api'

const router = useRouter()

interface TrendingCoin {
  id: string
  name: string
  symbol: string
  thumb: string
  price_btc: number
}

const trendingCoins = ref<TrendingCoin[]>([])
const isLoading = ref(true)

onMounted(async () => {
  try {
    const response = await cryptoApi.getTrendingCoins()
    trendingCoins.value = response.coins.slice(0, 5).map(c => c.item)
  } catch (error) {
    console.error('Error fetching trending coins:', error)
  } finally {
    isLoading.value = false
  }
})

function goToCoin(coinId: string) {
  router.push({ name: 'coin-detail', params: { id: coinId } })
}
</script>

<template>
  <div class="crypto-card">
    <div class="flex items-center gap-2 mb-4">
      <span class="text-xl">🔥</span>
      <h3 class="font-semibold text-white">Trending</h3>
    </div>

    <div v-if="isLoading" class="space-y-3">
      <div v-for="i in 5" :key="i" class="flex items-center gap-3">
        <div class="w-8 h-8 bg-slate-700 rounded-full animate-pulse"></div>
        <div class="flex-1">
          <div class="h-4 bg-slate-700 rounded w-24 animate-pulse"></div>
        </div>
      </div>
    </div>

    <ul v-else class="space-y-2">
      <li
        v-for="(coin, index) in trendingCoins"
        :key="coin.id"
        @click="goToCoin(coin.id)"
        class="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-700/50 cursor-pointer transition-colors"
      >
        <span class="text-sm text-slate-500 w-4">{{ index + 1 }}</span>
        <img
          :src="coin.thumb"
          :alt="coin.name"
          class="w-8 h-8 rounded-full"
        />
        <div class="flex-1 min-w-0">
          <p class="font-medium text-white truncate">{{ coin.name }}</p>
          <p class="text-xs text-slate-400 uppercase">{{ coin.symbol }}</p>
        </div>
      </li>
    </ul>
  </div>
</template>
