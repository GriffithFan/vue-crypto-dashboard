<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  label: string
  color?: 'default' | 'success' | 'danger' | 'warning' | 'info'
}>()

const colorClasses = computed(() => {
  const colors = {
    default: 'bg-slate-600/50 text-slate-300',
    success: 'bg-emerald-500/20 text-emerald-400',
    danger: 'bg-red-500/20 text-red-400',
    warning: 'bg-yellow-500/20 text-yellow-400',
    info: 'bg-blue-500/20 text-blue-400',
  }
  return colors[props.color ?? 'default']
})
</script>

<template>
  <span
    class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium"
    :class="colorClasses"
  >
    {{ label }}
  </span>
</template>
