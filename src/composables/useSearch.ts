import { ref, watch } from 'vue'
import { cryptoApi } from '@/services/api'

export function useSearch() {
  const searchQuery = ref('')
  const searchResults = ref<{ id: string; name: string; symbol: string; thumb: string }[]>([])
  const isSearching = ref(false)
  const showResults = ref(false)

  let debounceTimeout: ReturnType<typeof setTimeout> | null = null

  async function performSearch(query: string) {
    if (query.length < 2) {
      searchResults.value = []
      return
    }

    isSearching.value = true
    try {
      const response = await cryptoApi.searchCoins(query)
      searchResults.value = response.coins.slice(0, 8)
    } catch (error) {
      console.error('Search error:', error)
      searchResults.value = []
    } finally {
      isSearching.value = false
    }
  }

  watch(searchQuery, (newQuery) => {
    if (debounceTimeout) clearTimeout(debounceTimeout)
    
    if (newQuery.length < 2) {
      searchResults.value = []
      showResults.value = false
      return
    }

    showResults.value = true
    debounceTimeout = setTimeout(() => {
      performSearch(newQuery)
    }, 300)
  })

  function clearSearch() {
    searchQuery.value = ''
    searchResults.value = []
    showResults.value = false
  }

  function hideResults() {
    showResults.value = false
  }

  return {
    searchQuery,
    searchResults,
    isSearching,
    showResults,
    clearSearch,
    hideResults,
  }
}
