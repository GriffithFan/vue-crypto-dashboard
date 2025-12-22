import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { cryptoApi } from '@/services/api'
import type { Coin, CoinDetail } from '@/types/crypto'

export const useCryptoStore = defineStore('crypto', () => {
  // State
  const coins = ref<Coin[]>([])
  const selectedCoin = ref<CoinDetail | null>(null)
  const watchlist = ref<string[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const lastUpdated = ref<Date | null>(null)

  // Getters
  const topGainers = computed(() => {
    return [...coins.value]
      .sort((a, b) => (b.price_change_percentage_24h ?? 0) - (a.price_change_percentage_24h ?? 0))
      .slice(0, 5)
  })

  const topLosers = computed(() => {
    return [...coins.value]
      .sort((a, b) => (a.price_change_percentage_24h ?? 0) - (b.price_change_percentage_24h ?? 0))
      .slice(0, 5)
  })

  const watchlistCoins = computed(() => {
    return coins.value.filter(coin => watchlist.value.includes(coin.id))
  })

  const totalMarketCap = computed(() => {
    return coins.value.reduce((sum, coin) => sum + coin.market_cap, 0)
  })

  // Actions
  async function fetchCoins(page: number = 1, perPage: number = 50) {
    isLoading.value = true
    error.value = null

    try {
      const data = await cryptoApi.getCoins({
        page,
        per_page: perPage,
        sparkline: true,
        price_change_percentage: '24h,7d',
      })
      coins.value = data
      lastUpdated.value = new Date()
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to fetch coins'
      console.error('Error fetching coins:', e)
    } finally {
      isLoading.value = false
    }
  }

  async function fetchCoinDetails(coinId: string) {
    isLoading.value = true
    error.value = null

    try {
      selectedCoin.value = await cryptoApi.getCoinById(coinId)
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to fetch coin details'
      console.error('Error fetching coin details:', e)
    } finally {
      isLoading.value = false
    }
  }

  function addToWatchlist(coinId: string) {
    if (!watchlist.value.includes(coinId)) {
      watchlist.value.push(coinId)
      saveWatchlistToStorage()
    }
  }

  function removeFromWatchlist(coinId: string) {
    const index = watchlist.value.indexOf(coinId)
    if (index > -1) {
      watchlist.value.splice(index, 1)
      saveWatchlistToStorage()
    }
  }

  function toggleWatchlist(coinId: string) {
    if (watchlist.value.includes(coinId)) {
      removeFromWatchlist(coinId)
    } else {
      addToWatchlist(coinId)
    }
  }

  function isInWatchlist(coinId: string): boolean {
    return watchlist.value.includes(coinId)
  }

  // Persistence
  function saveWatchlistToStorage() {
    localStorage.setItem('crypto-watchlist', JSON.stringify(watchlist.value))
  }

  function loadWatchlistFromStorage() {
    const stored = localStorage.getItem('crypto-watchlist')
    if (stored) {
      try {
        watchlist.value = JSON.parse(stored)
      } catch {
        watchlist.value = []
      }
    }
  }

  // Initialize watchlist from storage
  loadWatchlistFromStorage()

  return {
    // State
    coins,
    selectedCoin,
    watchlist,
    isLoading,
    error,
    lastUpdated,
    // Getters
    topGainers,
    topLosers,
    watchlistCoins,
    totalMarketCap,
    // Actions
    fetchCoins,
    fetchCoinDetails,
    addToWatchlist,
    removeFromWatchlist,
    toggleWatchlist,
    isInWatchlist,
    loadWatchlistFromStorage,
  }
})
