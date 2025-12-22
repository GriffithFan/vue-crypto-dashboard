<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { SearchBar } from '@/components/crypto'
</script>

<template>
  <div class="min-h-screen bg-slate-900">
    <!-- Navigation -->
    <header class="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
      <nav class="max-w-7xl mx-auto px-4 py-4">
        <div class="flex items-center justify-between gap-4">
          <!-- Logo -->
          <RouterLink to="/" class="flex items-center gap-2 text-white font-bold text-xl hover:text-indigo-400 transition-colors shrink-0">
            <span class="text-2xl">💎</span>
            <span class="hidden sm:inline">CryptoDash</span>
          </RouterLink>

          <!-- Search Bar -->
          <div class="flex-1 max-w-md hidden md:block">
            <SearchBar />
          </div>

          <!-- Nav Links -->
          <div class="flex items-center gap-4 sm:gap-6">
            <RouterLink
              to="/"
              class="text-slate-400 hover:text-white transition-colors font-medium"
              active-class="!text-indigo-400"
            >
              Dashboard
            </RouterLink>
            <RouterLink
              to="/watchlist"
              class="text-slate-400 hover:text-white transition-colors font-medium flex items-center gap-1"
              active-class="!text-indigo-400"
            >
              <span class="hidden sm:inline">Watchlist</span>
              <span class="sm:hidden">⭐</span>
            </RouterLink>
          </div>
        </div>
        
        <!-- Mobile Search -->
        <div class="mt-3 md:hidden">
          <SearchBar />
        </div>
      </nav>
    </header>

    <!-- Main Content -->
    <RouterView />
  </div>
</template>

<style scoped>
/* Navigation active state enhancement */
a.router-link-active {
  color: #818cf8;
}
</style>
