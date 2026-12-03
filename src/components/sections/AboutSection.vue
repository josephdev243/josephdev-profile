
<script setup>
import { ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import profileImage from '@/assets/images/Joseph.jpeg'

import {
  faCode,
  faGraduationCap,
  faDownload,
  faArrowRight,
  faLightbulb
} from '@fortawesome/free-solid-svg-icons'

const name = ref('Joseph')

const journey = [
  {
    year: '2023',
    title: 'Started Computer Science',
    description: 'Began my academic journey in Computer Science at Kisii University.',
    icon: faGraduationCap
  },
  {
    year: '2025',
    title: 'Practical Development',
    description: 'Expanded my programming experience through software development projects and practical learning.',
    icon: faCode
  },
  {
    year: '2026',
    title: 'Growing as a Developer',
    description: 'Continuing to build real-world applications, explore emerging technologies, and strengthen my technical skills.',
    icon: faLightbulb
  }
]
</script>

<template>
  <section
    id="about"
    class="scroll-mt-20 bg-white px-6 py-20"
  >
    <!-- Section Heading -->
    <div class="mx-auto mb-16 max-w-7xl text-center">
      <h3 class="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-500">
        My Intro
      </h3>

      <h2 class="text-3xl font-bold tracking-wide text-gray-900 md:text-4xl">
        About Me
      </h2>
    </div>

    <!-- Main About Content -->
    <div class="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">

      <!-- Profile Column -->
      <div class="lg:col-span-5">
        <div class="mx-auto max-w-md">
          <div class="overflow-hidden rounded-2xl shadow-xl">
            <img
              :src="profileImage"
              :alt="`${name}'s profile picture`"
              class="h-auto w-full object-cover"
            >
          </div>
        </div>
      </div>

      <!-- Information Column -->
      <div class="lg:col-span-7">

        <!-- Introduction -->
        <div class="mb-10">
          <p class="leading-8 text-gray-600">
            I am a Computer Science student passionate about software
            development, technology, and problem-solving. I enjoy exploring
            new technologies, developing practical applications, and
            creating digital solutions that address real-world challenges.
            My goal is to become a well-rounded developer who builds
            reliable, useful, and impactful software.
          </p>
        </div>

        <!-- Journey Timeline -->
        <div class="mb-12">
          <h3 class="mb-7 text-xl font-bold text-gray-900">
            My Journey
          </h3>

          <div class="relative space-y-8 border-l-2 border-blue-100 pl-8">

            <div
              v-for="item in journey"
              :key="item.year"
              class="relative"
            >
              <!-- Timeline Marker -->
              <span class="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-blue-500 bg-white"></span>

              <span class="mb-2 inline-block text-sm font-bold text-blue-500">
                {{ item.year }}
              </span>

              <h4 class="mb-2 font-semibold text-gray-900">
                {{ item.title }}
              </h4>

              <p class="leading-7 text-gray-600">
                {{ item.description }}
              </p>
            </div>

          </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex flex-wrap gap-4">

          <a
            href="#portfolio"
            class="inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-6 py-3 font-semibold text-white transition-colors duration-300 hover:bg-blue-600"
          >
            View My Work
            <FontAwesomeIcon :icon="faArrowRight" />
          </a>

          <a
            href="/assets/Joseph_Omondi_CV.pdf"
            download
            class="inline-flex items-center gap-2 rounded-lg border-2 border-indigo-500 px-6 py-3 font-semibold text-blue-500 transition-colors duration-300 hover:bg-indigo-500 hover:text-white"
          >
            <FontAwesomeIcon :icon="faDownload" />
            Download CV
          </a>

        </div>
      </div>
    </div>
  </section>
</template>
