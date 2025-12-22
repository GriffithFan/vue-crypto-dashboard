<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  value: number | undefined | null
  size?: 'sm' | 'md' | 'lg'
  showIcon?: boolean
}>()

const isPositive = computed(() => (props.value ?? 0) >= 0)
const formattedValue = computed(() => {
  if (props.value === undefined || props.value === null) return 'N/A'
  return `${isPositive.value ? '+' : ''}${props.value.toFixed(2)}%`
})
</script>

<template>
  <span
    class="inline-flex items-center gap-1 font-medium"
    :class="[
      isPositive ? 'text-emerald-400' : 'text-red-400',
      {
        'text-xs': size === 'sm',
        'text-sm': size === 'md' || !size,
        'text-base': size === 'lg',
      }
    ]"
  >
    <svg
      v-if="showIcon"
      class="w-3 h-3"
      :class="{ 'rotate-180': !isPositive }"
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path
        fill-rule="evenodd"
        d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z"
        clip-rule="evenodd"
      />
    </svg>
    {{ formattedValue }}
  </span>
</template>
