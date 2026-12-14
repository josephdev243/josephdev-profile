<script setup lang="ts">
import { ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { footerContent } from '@/data/Services'

const currentYear = ref(new Date().getFullYear())
</script>

<template>
  <footer id="footer" class="bg-gray-950 py-10 text-gray-300">
    <div class="mx-auto max-w-7xl px-6">
      <div class="mb-7 text-center">
        <h2 class="text-2xl font-bold tracking-wide text-white">{{ footerContent.name }}</h2>
      </div>

      <nav class="mb-7 flex flex-wrap justify-center gap-8">
        <a
          v-for="link in footerContent.navLinks"
          :key="link.name"
          :href="link.url"
          class="text-sm font-medium transition-colors duration-300 hover:text-blue-400"
        >
          {{ link.name }}
        </a>
      </nav>

      <div class="mb-7 flex items-center justify-center gap-6">
        <a
          v-for="social in footerContent.socialLinks"
          :key="social.name"
          :href="social.url"
          :aria-label="social.name"
          target="_blank"
          rel="noopener noreferrer"
          class="text-xl text-gray-400 transition-colors duration-300 hover:text-blue-400"
        >
          <FontAwesomeIcon :icon="social.icon" />
        </a>
      </div>

      <div class="border-t border-gray-800 pt-6 text-center">
        <p class="text-sm text-gray-400">© {{ currentYear }} {{ footerContent.name }}. All Rights Reserved.</p>
      </div>
    </div>
  </footer>
</template>
