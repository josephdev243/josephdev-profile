<script setup lang="ts">
import { computed, ref } from 'vue'
import { projects } from '@/data/Services'

const query = ref('')
const filteredProjects = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return projects
  return projects.filter((p) => {
    return (
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.technologies.some((t) => t.toLowerCase().includes(q))
    )
  })
})
</script>

<template>
  <section id="portfolio" class="scroll-mt-20 bg-white px-6 py-20">
    <div class="mx-auto mb-16 max-w-7xl text-center">
      <h3 class="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-500">My Recent Work</h3>
      <h2 class="text-3xl font-bold tracking-wide text-gray-900 md:text-4xl">My Portfolio</h2>
      <div class="mx-auto mt-6 max-w-md">
        <input
          v-model="query"
          type="text"
          placeholder="Filter projects..."
          class="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>
    </div>

    <div class="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-2">
      <div
        v-for="project in filteredProjects"
        :key="project.title"
        class="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
      >
        <div class="bg-white p-4">
          <div class="h-56 overflow-hidden rounded-xl bg-gray-100">
            <img :src="project.image" :alt="project.title" class="h-full w-full rounded-xl object-cover" />
          </div>
        </div>

        <div class="p-6">
          <h3 class="mb-3 text-xl font-bold text-gray-900">{{ project.title }}</h3>
          <p class="mb-6 leading-7 text-gray-600">{{ project.description }}</p>

          <div class="mb-6 flex flex-wrap gap-2">
            <span
              v-for="technology in project.technologies"
              :key="technology"
              class="rounded-md bg-gray-100 px-3 py-2 text-xs font-medium text-gray-600"
            >
              {{ technology }}
            </span>
          </div>

          <div class="border-t border-gray-100 pt-5">
            <a
              v-if="project.github"
              :href="project.github"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 font-semibold text-blue-500 transition-colors hover:text-blue-700"
            >
              View on GitHub
            </a>
            <span v-else class="text-sm text-gray-400">Private / coming soon</span>
          </div>
        </div>
      </div>
    </div>

    <p v-if="filteredProjects.length === 0" class="mt-8 text-center text-sm text-gray-500">No projects match that filter.</p>
  </section>
</template>
