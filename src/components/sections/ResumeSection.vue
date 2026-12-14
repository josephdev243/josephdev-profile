<script setup lang="ts">
import { ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { skillGroups } from '@/data/Services'

const selectedGroup = ref(skillGroups[0]?.title ?? '')
</script>

<template>
  <section id="resume" class="scroll-mt-20 bg-[var(--surface-color)] px-6 py-20">
    <div class="mx-auto mb-16 max-w-7xl text-center">
      <h3 class="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-500">My Abilities</h3>
      <h2 class="text-3xl font-bold tracking-wide text-[var(--heading-color)] md:text-4xl">My Skills</h2>
    </div>

    <div class="mx-auto max-w-7xl">
      <div class="mb-8 flex flex-wrap justify-center gap-3">
        <button
          v-for="group in skillGroups"
          :key="group.title"
          type="button"
          class="rounded-full px-4 py-2 text-sm font-semibold transition"
          :class="selectedGroup === group.title ? 'bg-indigo-500 text-white' : 'bg-white text-gray-700 border border-gray-200 hover:border-indigo-300'"
          @click="selectedGroup = group.title"
        >
          {{ group.title }}
        </button>
      </div>

      <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div
          v-for="group in skillGroups"
          :key="group.title"
          class="rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition"
          :class="group.title === selectedGroup ? 'ring-2 ring-indigo-200' : ''"
        >
          <div class="mb-6 flex items-center gap-3">
            <div class="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-lg text-blue-500">
              <FontAwesomeIcon :icon="group.icon" />
            </div>
            <h3 class="text-lg font-bold text-gray-900">{{ group.title }}</h3>
          </div>

          <div class="space-y-5">
            <div
              v-for="skill in group.skills"
              :key="skill.name"
              class="flex items-center justify-between gap-3 border-b border-gray-100 pb-3 last:border-0 last:pb-0"
            >
              <span class="font-medium text-gray-800">{{ skill.name }}</span>
              <span class="text-right text-xs text-gray-500">{{ skill.level }}</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>
