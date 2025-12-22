<script setup lang="ts">
import { onMounted } from 'vue'
import { useCryptoStore } from '@/stores/crypto'
import CryptoCard from '@/components/crypto/CryptoCard.vue'
import { useRouter } from 'vue-router'

const cryptoStore = useCryptoStore()
const router = useRouter()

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
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-white mb-2">
        ⭐ Mi Watchlist
      </h1>
      <p class="text-slate-400">
        Tus criptomonedas favoritas en un solo lugar
      </p>
    </div>

    <!-- Empty State -->
    <div
      v-if="cryptoStore.watchlistCoins.length === 0"
      class="crypto-card text-center py-16"
    >
      <div class="text-6xl mb-4">📋</div>
      <h2 class="text-xl font-semibold text-white mb-2">Tu watchlist está vacía</h2>
      <p class="text-slate-400 mb-6">
        Agrega criptomonedas a tu watchlist para seguirlas de cerca
      </p>
      <router-link
        to="/"
        class="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-white font-medium transition-colors"
      >
        Explorar criptomonedas
      </router-link>
    </div>

    <!-- Watchlist Grid -->
    <div
      v-else
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
    >
      <CryptoCard
        v-for="coin in cryptoStore.watchlistCoins"
        :key="coin.id"
        :coin="coin"
        @click="handleCoinClick"
      />
    </div>
  </main>
</template>
