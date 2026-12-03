
<script setup>
import HeroSection from '@/components/sections/HeroSection.vue'
import Footer from '@/components/layout/Footer.vue'
import Navbar from '@/components/layout/Navbar.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import ResumeSection from '@/components/sections/ResumeSection.vue'
import PortfolioSection from '@/components/sections/PortfolioSection.vue'
import ServicesSection from './components/sections/ServicesSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
</script>

<template>
  <div class="min-h-screen">
    <Navbar />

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
