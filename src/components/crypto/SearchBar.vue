<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useSearch } from '@/composables'

const router = useRouter()
const { searchQuery, searchResults, isSearching, showResults, clearSearch, hideResults } = useSearch()
const inputRef = ref<HTMLInputElement | null>(null)

function selectCoin(coinId: string) {
  router.push({ name: 'coin-detail', params: { id: coinId } })
  clearSearch()
}

function handleBlur() {
  setTimeout(() => {
    hideResults()
  }, 200)
}

function handleFocus() {
  if (searchQuery.value.length >= 2) {
    showResults.value = true
  }
}
</script>

<template>
  <div class="relative w-full max-w-md">
    <!-- Search Input -->
    <div class="relative">
      <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <svg
          class="h-5 w-5 text-slate-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
      <input
        ref="inputRef"
        v-model="searchQuery"
        type="text"
        placeholder="Buscar criptomonedas..."
        class="w-full pl-10 pr-10 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
        @blur="handleBlur"
        @focus="handleFocus"
      />
      <!-- Loading indicator -->
      <div
        v-if="isSearching"
        class="absolute inset-y-0 right-0 pr-3 flex items-center"
      >
        <div class="animate-spin h-4 w-4 border-2 border-indigo-500 border-t-transparent rounded-full"></div>
      </div>
      <!-- Clear button -->
      <button
        v-else-if="searchQuery"
        @click="clearSearch"
        class="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-white"
      >
        <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Search Results Dropdown -->
    <Transition
      enter-active-class="transition ease-out duration-200"
      enter-from-class="opacity-0 translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition ease-in duration-150"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-1"
    >
      <div
        v-if="showResults && searchResults.length > 0"
        class="absolute z-50 w-full mt-2 bg-slate-800 border border-slate-700 rounded-xl shadow-xl overflow-hidden"
      >
        <ul class="divide-y divide-slate-700">
          <li
            v-for="coin in searchResults"
            :key="coin.id"
            @click="selectCoin(coin.id)"
            class="flex items-center gap-3 px-4 py-3 hover:bg-slate-700 cursor-pointer transition-colors"
          >
            <img
              :src="coin.thumb"
              :alt="coin.name"
              class="w-8 h-8 rounded-full"
            />
            <div class="flex-1 min-w-0">
              <p class="font-medium text-white truncate">{{ coin.name }}</p>
              <p class="text-sm text-slate-400 uppercase">{{ coin.symbol }}</p>
            </div>
            <svg class="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </li>
        </ul>
      </div>
    </Transition>

    <!-- No results -->
    <div
      v-if="showResults && searchQuery.length >= 2 && !isSearching && searchResults.length === 0"
      class="absolute z-50 w-full mt-2 bg-slate-800 border border-slate-700 rounded-xl shadow-xl p-4 text-center"
    >
      <p class="text-slate-400">No se encontraron resultados para "{{ searchQuery }}"</p>
    </div>
  </div>
</template>
