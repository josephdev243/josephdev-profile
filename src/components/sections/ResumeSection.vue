
<script setup>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

import {
  faCode,
  faServer,
  faDatabase,
  faCloud
} from '@fortawesome/free-solid-svg-icons'

const skillGroups = [
  {
    title: 'Frontend Development',
    icon: faCode,
    skills: [
      { name: 'HTML & CSS', level: 'Practical experience' },
      { name: 'JavaScript', level: 'Developing' },
      { name: 'Vue.js', level: 'Currently learning' },
      { name: 'Tailwind CSS', level: 'Currently learning' }
    ]
  },
  {
    title: 'Backend Development',
    icon: faServer,
    skills: [
      { name: 'Python', level: 'Practical experience' },
      { name: 'Django', level: 'Developing' },
      { name: 'Java', level: 'Developing' },
      { name: 'REST APIs', level: 'Developing' }
    ]
  },
  {
    title: 'Databases',
    icon: faDatabase,
    skills: [
      { name: 'PostgreSQL', level: 'Developing' },
      { name: 'MySQL', level: 'Developing' },
      { name: 'SQL', level: 'Practical experience' }
    ]
  },
  {
    title: 'Tools & Technologies',
    icon: faCloud,
    skills: [
      { name: 'Git & GitHub', level: 'Practical experience' },
      { name: 'Docker', level: 'Developing' },
      { name: 'Linux', level: 'Practical experience' },
      { name: 'Postman', level: 'Developing' }
    ]
  }
]

const focusAreas = [
  'Backend Development',
  'Artificial Intelligence',
  'Cybersecurity',
  'Cloud Computing',
  'Software Engineering'
]
</script>

<template>
  <section
    id="resume"
    class="scroll-mt-20 bg-[var(--surface-color)] px-6 py-20"
  >
    <!-- Section Heading -->
    <div class="mx-auto mb-16 max-w-7xl text-center">
      <h3 class="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-500">
        My Abilities
      </h3>

      <h2 class="text-3xl font-bold tracking-wide text-[var(--heading-color)] md:text-4xl">
        My Skills
      </h2>
    </div>

    <!-- Main Skills Content -->
    <div class="mx-auto max-w-7xl">

      <!-- Skills Grid -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2">

        <div
          v-for="group in skillGroups"
          :key="group.title"
          class="rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
        >
          <!-- Skill Category Heading -->
          <div class="mb-6 flex items-center gap-3">

            <div class="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-lg text-blue-500">
              <FontAwesomeIcon :icon="group.icon" />
            </div>

            <h3 class="text-lg font-bold text-gray-900">
              {{ group.title }}
            </h3>

          </div>

          <!-- Skills List -->
          <div class="space-y-5">

            <div
              v-for="skill in group.skills"
              :key="skill.name"
              class="flex items-center justify-between gap-3 border-b border-gray-100 pb-3 last:border-0 last:pb-0"
            >
              <span class="font-medium text-gray-800">
                {{ skill.name }}
              </span>

              <span class="text-right text-xs text-gray-500">
                {{ skill.level }}
              </span>
            </div>

          </div>
        </div>

      </div>

    </div>
  </section>
</template>
