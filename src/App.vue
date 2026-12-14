<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import Footer from '@/components/layout/Footer.vue'
import Navbar from '@/components/layout/Navbar.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import ResumeSection from '@/components/sections/ResumeSection.vue'
import PortfolioSection from '@/components/sections/PortfolioSection.vue'
import ServicesSection from '@/components/sections/ServicesSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'

const isLoaded = ref(false)
const activeSection = ref('hero')

const handleLoad = (): void => {
  isLoaded.value = true
}

const syncSectionFromHash = (): void => {
  const hash = window.location.hash.replace('#', '')
  if (hash) activeSection.value = hash
}

onMounted(() => {
  window.addEventListener('load', handleLoad)
  if (document.readyState === 'complete') handleLoad()
  syncSectionFromHash()
})

watch(activeSection, (section) => {
  document.documentElement.dataset.activeSection = section
})
</script>

<template>
  <div class="min-h-screen" :class="{ 'opacity-100': isLoaded, 'opacity-0': !isLoaded }" style="transition: opacity 300ms ease">
    <Navbar @navigate="activeSection = $event" />

    <main class="min-h-screen pt-20">
      <HeroSection />
      <AboutSection />
      <ResumeSection />
      <PortfolioSection />
      <ServicesSection />
      <ContactSection />
    </main>

    <Footer />
  </div>
</template>
