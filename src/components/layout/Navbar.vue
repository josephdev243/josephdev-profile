
<script setup>
import { ref } from 'vue'
import profileImage from '@/assets/images/Jose.jpeg'

const name = ref('Joseph')

const navLinks = [
  { name: 'Home', url: '#hero' },
  { name: 'About', url: '#about' },
  { name: 'Resume', url: '#resume' },
  { name: 'Portfolio', url: '#portfolio' },
  { name: 'Services', url: '#services' },
  { name: 'Contact', url: '#contact' }
]

const isMobileMenuOpen = ref(false)

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}
</script>

<template>
  <header
    id="header"
    class="fixed top-0 left-0 z-50 w-full bg-gray-950 text-white shadow-lg"
  >
    <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

      <!-- Logo and Profile Name -->

      <a
        href="#hero"
        class="flex items-center text-2xl font-bold tracking-wide text-white transition-colors hover:text-blue-400"
      >
      <img
        :src="profileImage"
        :alt="name"
        class="mr-3 h-10 w-10 rounded-full object-cover"
      />
      {{ name }}
      </a>

      <!-- Desktop Navigation -->
      <nav class="hidden lg:block" aria-label="Main navigation">
        <ul class="flex items-center gap-8">
          <li v-for="link in navLinks" :key="link.name">
            <a
              :href="link.url"
              class="text-sm font-medium text-gray-300 transition-colors duration-300 hover:text-blue-400"
              :class="{ 'text-blue-400': link.name === 'Home' }"
            >
              {{ link.name }}
            </a>
          </li>
        </ul>
      </nav>

      <!-- Mobile Menu Button -->
      <button
        type="button"
        aria-label="Toggle navigation"
        :aria-expanded="isMobileMenuOpen"
        @click="isMobileMenuOpen = !isMobileMenuOpen"
        class="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-800 text-white transition-colors hover:bg-blue-500 lg:hidden"
      >
        <span class="text-2xl">
          {{ isMobileMenuOpen ? '×' : '☰' }}
        </span>
      </button>
    </div>

    <!-- Mobile Navigation -->
    <nav
      v-if="isMobileMenuOpen"
      class="border-t border-gray-800 bg-gray-950 px-6 py-4 lg:hidden"
      aria-label="Mobile navigation"
    >
      <ul class="flex flex-col gap-4">
        <li v-for="link in navLinks" :key="link.name">
          <a
            :href="link.url"
            @click="closeMobileMenu"
            class="block text-sm font-medium text-gray-300 transition-colors hover:text-blue-400"
          >
            {{ link.name }}
          </a>
        </li>
      </ul>
    </nav>
  </header>
</template>
