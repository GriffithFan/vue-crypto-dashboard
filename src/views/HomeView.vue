<script setup lang="ts">
import { onMounted } from 'vue'
import { useCryptoStore } from '@/stores/crypto'
import { CryptoCard, MarketStats, TrendingCoins } from '@/components/crypto'
import { useRouter } from 'vue-router'
import { useAutoRefresh, useCryptoFormatter } from '@/composables'

const cryptoStore = useCryptoStore()
const router = useRouter()
const { isAutoRefreshEnabled, toggleAutoRefresh } = useAutoRefresh(60000)
const { formatTimeAgo } = useCryptoFormatter()

onMounted(() => {
  if (cryptoStore.coins.length === 0) {
    cryptoStore.fetchCoins()
  }
})

function handleCoinClick(coinId: string) {
  router.push({ name: 'coin-detail', params: { id: coinId } })
}
</script>

<template>
  <main class="py-8 px-4 max-w-7xl mx-auto">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
      <div>
        <h1 class="text-3xl font-bold text-white mb-2">
          🚀 Crypto Dashboard
        </h1>
        <p class="text-slate-400">
          Seguimiento en tiempo real de las principales criptomonedas
        </p>
        <p v-if="cryptoStore.lastUpdated" class="text-sm text-slate-500 mt-1">
          Actualizado {{ formatTimeAgo(cryptoStore.lastUpdated) }}
        </p>
      </div>
      <div class="flex items-center gap-3">
        <button
          @click="toggleAutoRefresh"
          class="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          :class="isAutoRefreshEnabled 
            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50' 
            : 'bg-slate-700 text-slate-400'"
        >
          {{ isAutoRefreshEnabled ? '🔄 Auto' : '⏸️ Pausado' }}
        </button>
        <button
          @click="cryptoStore.fetchCoins()"
          :disabled="cryptoStore.isLoading"
          class="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 rounded-lg text-white text-sm font-medium transition-colors inline-flex items-center gap-2"
        >
          <svg 
            class="w-4 h-4" 
            :class="{ 'animate-spin': cryptoStore.isLoading }"
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Actualizar
        </button>
      </div>
    </div>

    <!-- Market Stats -->
    <MarketStats />

    <!-- Main Layout -->
    <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <!-- Trending Sidebar (Desktop) -->
      <div class="hidden lg:block order-2 lg:order-1">
        <TrendingCoins />
      </div>

      <!-- Main Content -->
      <div class="lg:col-span-3 order-1 lg:order-2">
        <!-- Loading State -->
        <div v-if="cryptoStore.isLoading && cryptoStore.coins.length === 0" class="flex items-center justify-center py-20">
          <div class="animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent"></div>
          <span class="ml-3 text-slate-400">Cargando criptomonedas...</span>
        </div>

        <!-- Error State -->
        <div
          v-else-if="cryptoStore.error"
          class="bg-red-500/10 border border-red-500/50 rounded-xl p-6 text-center"
        >
          <p class="text-red-400">{{ cryptoStore.error }}</p>
          <button
            @click="cryptoStore.fetchCoins()"
            class="mt-4 px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg text-white transition-colors"
          >
            Reintentar
          </button>
        </div>

        <!-- Coins Grid -->
        <div
          v-else
          class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
        >
          <CryptoCard
            v-for="coin in cryptoStore.coins"
            :key="coin.id"
            :coin="coin"
            @click="handleCoinClick"
          />
        </div>
      </div>
    </div>

    <!-- Trending (Mobile) -->
    <div class="mt-8 lg:hidden">
      <TrendingCoins />
    </div>
  </main>
</template>
