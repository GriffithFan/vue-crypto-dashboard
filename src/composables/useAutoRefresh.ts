import { ref, onMounted, onUnmounted } from 'vue'
import { useCryptoStore } from '@/stores/crypto'

export function useAutoRefresh(intervalMs: number = 60000) {
  const cryptoStore = useCryptoStore()
  const isAutoRefreshEnabled = ref(true)
  let intervalId: ReturnType<typeof setInterval> | null = null

  function startAutoRefresh() {
    if (intervalId) return
    intervalId = setInterval(() => {
      if (isAutoRefreshEnabled.value) {
        cryptoStore.fetchCoins()
      }
    }, intervalMs)
  }

  function stopAutoRefresh() {
    if (intervalId) {
      clearInterval(intervalId)
      intervalId = null
    }
  }

  function toggleAutoRefresh() {
    isAutoRefreshEnabled.value = !isAutoRefreshEnabled.value
    if (isAutoRefreshEnabled.value) {
      startAutoRefresh()
    } else {
      stopAutoRefresh()
    }
  }

  onMounted(() => {
    if (isAutoRefreshEnabled.value) {
      startAutoRefresh()
    }
  })

  onUnmounted(() => {
    stopAutoRefresh()
  })

  return {
    isAutoRefreshEnabled,
    startAutoRefresh,
    stopAutoRefresh,
    toggleAutoRefresh,
  }
}
