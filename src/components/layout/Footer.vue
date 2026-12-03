
<script setup>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

import {
  faSquareXTwitter,
  faInstagram,
  faLinkedin
} from '@fortawesome/free-brands-svg-icons'

const navigationLinks = [
  { name: 'About', url: '#about' },
  { name: 'Portfolio', url: '#portfolio' },
  { name: 'Contact', url: '#contact' }
]

const socialLinks = [
  {
    name: 'Twitter',
    icon: faSquareXTwitter,
    url: 'https://twitter.com/'
  },
  {
    name: 'Instagram',
    icon: faInstagram,
    url: 'https://instagram.com/'
  },
  {
    name: 'LinkedIn',
    icon: faLinkedin,
    url: 'https://linkedin.com/'
  }
]

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer
    id="footer"
    class="bg-gray-950 py-10 text-gray-300"
  >
    <div class="mx-auto max-w-7xl px-6">

      <!-- Name -->
      <div class="mb-7 text-center">
        <h2 class="text-2xl font-bold tracking-wide text-white">
          Joseph Omondi
        </h2>
      </div>

      <!-- Navigation Links -->
      <nav class="mb-7 flex flex-wrap justify-center gap-8">
        <a
          v-for="link in navigationLinks"
          :key="link.name"
          :href="link.url"
          class="text-sm font-medium transition-colors duration-300 hover:text-blue-400"
        >
          {{ link.name }}
        </a>
      </nav>

      <!-- Social Media Links -->
      <div class="mb-7 flex items-center justify-center gap-6">
        <a
          v-for="social in socialLinks"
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

      <!-- Copyright -->
      <div class="border-t border-gray-800 pt-6 text-center">
        <p class="text-sm text-gray-400">
          © {{ currentYear }} Joseph Omondi. All Rights Reserved.
        </p>
      </div>

    </div>
  </footer>
</template>
