<script setup lang="ts">
import type { Coin } from '@/types/crypto'

defineProps<{
  coin: Coin
}>()

const emit = defineEmits<{
  click: [coinId: string]
}>()

function formatPrice(price: number): string {
  if (price >= 1) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price)
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 4,
    maximumFractionDigits: 6,
  }).format(price)
}

function formatMarketCap(value: number): string {
  if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`
  if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`
  return `$${value.toLocaleString()}`
}

function formatPercentage(value: number | undefined): string {
  if (value === undefined || value === null) return 'N/A'
  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`
}
</script>

<template>
  <div
    class="crypto-card cursor-pointer group"
    @click="emit('click', coin.id)"
  >
    <!-- Header: Coin info -->
    <div class="flex items-center justify-between mb-4">
      <div class="flex items-center gap-3">
        <img
          :src="coin.image"
          :alt="coin.name"
          class="w-10 h-10 rounded-full"
        />
        <div>
          <h3 class="font-semibold text-white group-hover:text-indigo-400 transition-colors">
            {{ coin.name }}
          </h3>
          <span class="text-sm text-slate-400 uppercase">{{ coin.symbol }}</span>
        </div>
      </div>
      <span class="text-xs text-slate-500 bg-slate-700/50 px-2 py-1 rounded">
        #{{ coin.market_cap_rank }}
      </span>
    </div>

    <!-- Price -->
    <div class="mb-3">
      <p class="text-2xl font-bold text-white">
        {{ formatPrice(coin.current_price) }}
      </p>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-2 gap-3 text-sm">
      <!-- 24h Change -->
      <div class="bg-slate-700/30 rounded-lg p-2">
        <span class="text-slate-400 text-xs">24h</span>
        <p
          :class="[
            'font-medium',
            coin.price_change_percentage_24h >= 0 ? 'text-profit' : 'text-loss'
          ]"
        >
          {{ formatPercentage(coin.price_change_percentage_24h) }}
        </p>
      </div>

      <!-- 7d Change -->
      <div class="bg-slate-700/30 rounded-lg p-2">
        <span class="text-slate-400 text-xs">7d</span>
        <p
          :class="[
            'font-medium',
            (coin.price_change_percentage_7d ?? 0) >= 0 ? 'text-profit' : 'text-loss'
          ]"
        >
          {{ formatPercentage(coin.price_change_percentage_7d) }}
        </p>
      </div>

      <!-- Market Cap -->
      <div class="col-span-2 bg-slate-700/30 rounded-lg p-2">
        <span class="text-slate-400 text-xs">Market Cap</span>
        <p class="font-medium text-white">
          {{ formatMarketCap(coin.market_cap) }}
        </p>
      </div>
    </div>

    <!-- Mini Sparkline (placeholder for chart) -->
    <div
      v-if="coin.sparkline_in_7d?.price"
      class="mt-3 h-12 flex items-end gap-px"
    >
      <div
        v-for="(price, index) in coin.sparkline_in_7d.price.filter((_, i) => i % 12 === 0)"
        :key="index"
        class="flex-1 rounded-t transition-all"
        :class="[
          coin.price_change_percentage_7d && coin.price_change_percentage_7d >= 0
            ? 'bg-emerald-500/60'
            : 'bg-red-500/60'
        ]"
        :style="{
          height: `${((price - Math.min(...coin.sparkline_in_7d.price)) /
            (Math.max(...coin.sparkline_in_7d.price) - Math.min(...coin.sparkline_in_7d.price))) * 100}%`,
          minHeight: '4px'
        }"
      />
    </div>
  </div>
</template>
