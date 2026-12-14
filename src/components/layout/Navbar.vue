<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { navLinks } from '@/data/Services'
import profileImage from '@/assets/images/Jose.jpeg'

const emit = defineEmits<{
  (e: 'navigate', section: string): void
}>()

const name = ref('Joseph')
const isMobileMenuOpen = ref(false)
const activeHash = ref('#hero')

const closeMobileMenu = (): void => {
  isMobileMenuOpen.value = false
}

const handleNavigate = (url: string): void => {
  activeHash.value = url
  closeMobileMenu()
}

const syncFromHash = (): void => {
  activeHash.value = window.location.hash || '#hero'
}

onMounted(() => {
  syncFromHash()
  window.addEventListener('hashchange', syncFromHash)
})

onUnmounted(() => {
  window.removeEventListener('hashchange', syncFromHash)
})

watch(activeHash, (hash) => {
  if (hash) {
    document.title = `Joseph Omondi | ${hash.replace('#', '')}`
    emit('navigate', hash.replace('#', ''))
  }
})
</script>

<template>
  <header id="header" class="fixed top-0 left-0 z-50 w-full bg-gray-950 text-white shadow-lg">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
      <a
        href="#hero"
        class="flex items-center text-2xl font-bold tracking-wide text-white transition-colors hover:text-blue-400"
        @click="handleNavigate('#hero')"
      >
        <img :src="profileImage" :alt="name" class="mr-3 h-10 w-10 rounded-full object-cover" />
        {{ name }}
      </a>

      <nav class="hidden lg:block" aria-label="Main navigation">
        <ul class="flex items-center gap-8">
          <li v-for="link in navLinks" :key="link.name">
            <a
              :href="link.url"
              class="text-sm font-medium transition-colors duration-300 hover:text-blue-400"
              :class="activeHash === link.url ? 'text-blue-400' : 'text-gray-300'"
              @click="handleNavigate(link.url)"
            >
              {{ link.name }}
            </a>
          </li>
        </ul>
      </nav>

      <div class="hidden items-center gap-4 lg:flex"></div>

      <button
        type="button"
        aria-label="Toggle navigation"
        :aria-expanded="isMobileMenuOpen"
        @click="isMobileMenuOpen = !isMobileMenuOpen"
        class="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-800 text-white transition-colors hover:bg-blue-500 lg:hidden"
      >
        <span class="text-2xl">{{ isMobileMenuOpen ? '×' : '☰' }}</span>
      </button>
    </div>

    <nav
      v-if="isMobileMenuOpen"
      class="border-t border-gray-800 bg-gray-950 px-6 py-4 lg:hidden"
      aria-label="Mobile navigation"
    >
      <ul class="flex flex-col gap-4">
        <li v-for="link in navLinks" :key="link.name">
          <a
            :href="link.url"
            @click="handleNavigate(link.url)"
            class="block text-sm font-medium transition-colors hover:text-blue-400"
            :class="activeHash === link.url ? 'text-blue-400' : 'text-gray-300'"
          >
            {{ link.name }}
          </a>
        </li>

      </ul>
    </nav>
  </header>
</template>
