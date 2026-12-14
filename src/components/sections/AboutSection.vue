<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { aboutContent, journeyItems } from '@/data/Services'

const visibleItems = ref(0)

onMounted(() => {
  visibleItems.value = journeyItems.length
})
</script>

<template>
  <section id="about" class="scroll-mt-20 bg-white px-6 py-20">
    <div class="mx-auto mb-16 max-w-7xl text-center">
      <h3 class="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-500">My Intro</h3>
      <h2 class="text-3xl font-bold tracking-wide text-gray-900 md:text-4xl">About Me</h2>
    </div>

    <div class="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
      <div class="lg:col-span-5">
        <div class="mx-auto max-w-md">
          <div class="overflow-hidden rounded-2xl shadow-xl">
            <img :src="aboutContent.profileImage" :alt="`${aboutContent.name}'s profile picture`" class="h-auto w-full object-cover" />
          </div>
        </div>
      </div>

      <div class="lg:col-span-7">
        <div class="mb-10">
          <p class="leading-8 text-gray-600">{{ aboutContent.intro }}</p>
        </div>

        <div class="mb-12">
          <h3 class="mb-7 text-xl font-bold text-gray-900">My Journey</h3>
          <div class="relative space-y-8 border-l-2 border-blue-100 pl-8">
            <div
              v-for="(item, index) in journeyItems"
              :key="item.year"
              class="relative transition-all duration-500"
              :class="index < visibleItems ? 'translate-x-0 opacity-100' : 'translate-x-2 opacity-0'"
            >
              <span class="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-blue-500 bg-white"></span>
              <span class="mb-2 inline-block text-sm font-bold text-blue-500">{{ item.year }}</span>
              <h4 class="mb-2 font-semibold text-gray-900">{{ item.title }}</h4>
              <p class="leading-7 text-gray-600">{{ item.description }}</p>
            </div>
          </div>
        </div>

        <div class="flex flex-wrap gap-4">
          <a
            href="#portfolio"
            class="inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-6 py-3 font-semibold text-white transition-colors duration-300 hover:bg-blue-600"
          >
            {{ aboutContent.workLabel }}
            <FontAwesomeIcon :icon="aboutContent.workIcon" />
          </a>

          <a
            :href="aboutContent.cvUrl"
            download
            class="inline-flex items-center gap-2 rounded-lg border-2 border-indigo-500 px-6 py-3 font-semibold text-blue-500 transition-colors duration-300 hover:bg-indigo-500 hover:text-white"
          >
            <FontAwesomeIcon :icon="aboutContent.cvIcon" />
            {{ aboutContent.cvLabel }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
