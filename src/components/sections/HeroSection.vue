
<script setup>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import profileImage from '@/assets/images/Joseph.jpeg'

import {
  faPalette,
  faCode,
  faLightbulb,
  faArrowRight,
  faEnvelope
} from '@fortawesome/free-solid-svg-icons'

const name = 'Joseph Omondi'

const floatingCards = [
  {
    title: 'Testing Systems',
    icon: faPalette,
    position: 'card-1'
  },
  {
    title: 'Development',
    icon: faCode,
    position: 'card-2'
  },
  {
    title: 'Creative Ideas',
    icon: faLightbulb,
    position: 'card-3'
  }
]
</script>

<template>
  <section
    id="hero"
    class="relative overflow-hidden bg-[var(--surface-color)] px-6 py-20 lg:py-28"
  >
    <div class="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-2">

      <!-- Hero Content -->
      <div class="order-2 lg:order-1">
        <div class="content-wrapper">

          <!-- Introduction -->
          <h1 class="mb-6 text-2xl font-bold leading-tight text-black sm:text-3xl md:text-4xl lg:text-3xl xl:text-4xl whitespace-nowrap">
            Hello, I'm Joseph Omondi. <br>
            <span class="text-indigo-500">
              Software Developer.
            </span>
          </h1>

          <p class="mb-8 max-w-xl text-base leading-8 text-[var(--default-color)] md:text-lg">
            I'm a Computer Science student who enjoys building applications,
            working with backend technologies, and figuring out how things work.
            I'm constantly learning, experimenting with new ideas, and improving
            my skills through practical projects.
          </p>

          <!-- Hero Buttons -->
          <div class="mb-9 flex flex-wrap gap-4">

            <a
              href="#portfolio"
              class="inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-7 py-3 font-semibold text-white transition hover:bg-blue-600"
            >
              View My Work
              <FontAwesomeIcon :icon="faArrowRight" />
            </a>

            <a
              href="#contact"
              class="inline-flex items-center gap-2 rounded-lg border-2 border-indigo-500 px-7 py-3 font-semibold text-blue-500 transition hover:bg-indigo-500 hover:text-white"
            >
              <FontAwesomeIcon :icon="faEnvelope" />
              Get In Touch
            </a>

          </div>
        </div>
      </div>

      <!-- Hero Image -->
      <div class="order-1 lg:order-2">
        <div class="relative mx-auto max-w-md">

          <!-- Floating Cards -->
          <div
            v-for="card in floatingCards"
            :key="card.title"
            :class="card.position"
            class="absolute z-10 hidden items-center gap-3 rounded-xl bg-white px-5 py-4 shadow-lg sm:flex"
          >
            <span class="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-lg text-blue-500">
              <FontAwesomeIcon :icon="card.icon" />
            </span>

            <span class="font-semibold text-gray-800">
              {{ card.title }}
            </span>
          </div>

          <!-- Profile Image -->
          <div class="overflow-hidden rounded-3xl shadow-2xl">
            <img
              :src="profileImage"
              :alt="`${name}, software developer`"
              class="h-[450px] w-full object-cover object-center"
            >
          </div>

          <!-- Image Overlay -->
          <div class="pointer-events-none absolute inset-0 rounded-3xl border border-white/20"></div>

        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
.card-1 {
  top: 12%;
  left: -12%;
}

.card-2 {
  top: 45%;
  right: -15%;
}

.card-3 {
  bottom: 10%;
  left: -12%;
}
</style>
