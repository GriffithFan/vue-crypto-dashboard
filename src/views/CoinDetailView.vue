<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCryptoStore } from '@/stores/crypto'
import { PriceChart } from '@/components/charts'
import { useCryptoFormatter } from '@/composables'

const route = useRoute()
const router = useRouter()
const cryptoStore = useCryptoStore()
const { formatPrice, formatMarketCap, formatPercentage } = useCryptoFormatter()

const coinId = computed(() => route.params.id as string)

onMounted(() => {
  if (coinId.value) {
    cryptoStore.fetchCoinDetails(coinId.value)
  }
})

const coin = computed(() => cryptoStore.selectedCoin)

function goBack() {
  router.push({ name: 'home' })
}

function toggleWatchlist() {
  if (coin.value) {
    cryptoStore.toggleWatchlist(coin.value.id)
  }
}
</script>

<template>
  <main class="py-8 px-4 max-w-5xl mx-auto">
    <!-- Back Button -->
    <button
      @click="goBack"
      class="mb-6 flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
      Volver al Dashboard
    </button>

    <!-- Loading State -->
    <div v-if="cryptoStore.isLoading" class="flex items-center justify-center py-20">
      <div class="animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent"></div>
      <span class="ml-3 text-slate-400">Cargando detalles...</span>
    </div>

    <!-- Error State -->
    <div
      v-else-if="cryptoStore.error"
      class="bg-red-500/10 border border-red-500/50 rounded-xl p-6 text-center"
    >
      <p class="text-red-400">{{ cryptoStore.error }}</p>
      <button
        @click="cryptoStore.fetchCoinDetails(coinId)"
        class="mt-4 px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg text-white transition-colors"
      >
        Reintentar
      </button>
    </div>

    <!-- Coin Details -->
    <div v-else-if="coin" class="space-y-6">
      <!-- Header -->
      <div class="crypto-card">
        <div class="flex items-start justify-between">
          <div class="flex items-center gap-4">
            <img
              :src="coin.image"
              :alt="coin.name"
              class="w-16 h-16 rounded-full"
            />
            <div>
              <h1 class="text-3xl font-bold text-white">{{ coin.name }}</h1>
              <p class="text-slate-400 uppercase">{{ coin.symbol }} • #{{ coin.market_cap_rank }}</p>
            </div>
          </div>
          <button
            @click="toggleWatchlist"
            class="p-2 rounded-lg transition-colors"
            :class="cryptoStore.isInWatchlist(coin.id) 
              ? 'bg-yellow-500/20 text-yellow-400' 
              : 'bg-slate-700 text-slate-400 hover:text-white'"
          >
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </button>
        </div>

        <!-- Price Section -->
        <div class="mt-6">
          <p class="text-4xl font-bold text-white">
            {{ formatPrice(coin.market_data?.current_price?.usd ?? coin.current_price) }}
          </p>
          <div class="flex items-center gap-4 mt-2">
            <span
              :class="[
                'text-lg font-medium',
                (coin.market_data?.price_change_percentage_24h ?? coin.price_change_percentage_24h) >= 0 
                  ? 'text-profit' 
                  : 'text-loss'
              ]"
            >
              {{ formatPercentage(coin.market_data?.price_change_percentage_24h ?? coin.price_change_percentage_24h) }}
            </span>
            <span class="text-slate-500">24h</span>
          </div>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div class="crypto-card text-center">
          <p class="text-slate-400 text-sm mb-1">Market Cap</p>
          <p class="text-white font-semibold">
            {{ formatMarketCap(coin.market_data?.market_cap?.usd ?? coin.market_cap) }}
          </p>
        </div>
        <div class="crypto-card text-center">
          <p class="text-slate-400 text-sm mb-1">24h Volume</p>
          <p class="text-white font-semibold">
            {{ formatMarketCap(coin.market_data?.total_volume?.usd ?? coin.total_volume) }}
          </p>
        </div>
        <div class="crypto-card text-center">
          <p class="text-slate-400 text-sm mb-1">24h High</p>
          <p class="text-profit font-semibold">
            {{ formatPrice(coin.market_data?.high_24h?.usd ?? coin.high_24h) }}
          </p>
        </div>
        <div class="crypto-card text-center">
          <p class="text-slate-400 text-sm mb-1">24h Low</p>
          <p class="text-loss font-semibold">
            {{ formatPrice(coin.market_data?.low_24h?.usd ?? coin.low_24h) }}
          </p>
        </div>
      </div>

      <!-- Price Chart -->
      <PriceChart :coin-id="coinId" :initial-days="7" />

      <!-- Price Changes -->
      <div class="crypto-card">
        <h2 class="text-lg font-semibold text-white mb-4">Cambios de Precio</h2>
        <div class="grid grid-cols-3 gap-4">
          <div>
            <p class="text-slate-400 text-sm">7 días</p>
            <p
              :class="[
                'font-semibold',
                (coin.market_data?.price_change_percentage_7d ?? 0) >= 0 ? 'text-profit' : 'text-loss'
              ]"
            >
              {{ formatPercentage(coin.market_data?.price_change_percentage_7d) }}
            </p>
          </div>
          <div>
            <p class="text-slate-400 text-sm">30 días</p>
            <p
              :class="[
                'font-semibold',
                (coin.market_data?.price_change_percentage_30d ?? 0) >= 0 ? 'text-profit' : 'text-loss'
              ]"
            >
              {{ formatPercentage(coin.market_data?.price_change_percentage_30d) }}
            </p>
          </div>
          <div>
            <p class="text-slate-400 text-sm">Circulating Supply</p>
            <p class="font-semibold text-white">
              {{ coin.circulating_supply?.toLocaleString() ?? 'N/A' }}
            </p>
          </div>
        </div>
      </div>

      <!-- Description -->
      <div v-if="coin.description?.en" class="crypto-card">
        <h2 class="text-lg font-semibold text-white mb-4">Acerca de {{ coin.name }}</h2>
        <p class="text-slate-300 leading-relaxed" v-html="coin.description.en.split('. ').slice(0, 3).join('. ') + '.'"></p>
      </div>
    </div>
  </main>
</template>
