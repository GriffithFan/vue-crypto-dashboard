<script setup lang="ts">
defineProps<{
  title?: string
  subtitle?: string
  noPadding?: boolean
}>()
</script>

<template>
  <div class="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
    <div
      v-if="title || $slots.header"
      class="px-4 py-3 border-b border-slate-700"
    >
      <slot name="header">
        <div>
          <h3 class="font-semibold text-white">{{ title }}</h3>
          <p v-if="subtitle" class="text-sm text-slate-400">{{ subtitle }}</p>
        </div>
      </slot>
    </div>
    <div :class="{ 'p-4': !noPadding }">
      <slot />
    </div>
    <div
      v-if="$slots.footer"
      class="px-4 py-3 border-t border-slate-700 bg-slate-800/50"
    >
      <slot name="footer" />
    </div>
  </div>
</template>
