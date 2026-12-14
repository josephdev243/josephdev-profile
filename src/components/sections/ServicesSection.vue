<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { serviceItems } from '@/data/Services'

const isMounted = ref(false)

onMounted(() => {
  window.requestAnimationFrame(() => {
    isMounted.value = true
  })
})
</script>

<template>
  <section id="services" class="scroll-mt-20 bg-gray-50 px-6 py-20">
    <div class="mx-auto mb-16 max-w-7xl text-center">
      <h3 class="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-500">What I Do</h3>
      <h2 class="text-3xl font-bold tracking-wide text-gray-900 md:text-4xl">My Services</h2>
    </div>

    <div class="mx-auto grid max-w-7xl grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="(service, index) in serviceItems"
        :key="service.title"
        class="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-500"
        :class="isMounted ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'"
        :style="{ transitionDelay: `${index * 60}ms` }"
      >
        <div class="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-2xl text-blue-500">
          <FontAwesomeIcon :icon="service.icon" />
        </div>

        <h3 class="mb-4 text-xl font-bold text-gray-900">{{ service.title }}</h3>
        <p class="leading-7 text-gray-600">{{ service.description }}</p>
        <div class="mt-7 h-1 w-10 rounded-full bg-blue-500"></div>
      </div>
    </div>
  </section>
</template>
