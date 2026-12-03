
<script setup>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

import {
  faCode,
  faServer,
  faDatabase,
  faBug,
  faLaptopCode,
  faLightbulb
} from '@fortawesome/free-solid-svg-icons'

const services = [
  {
    title: 'Web Development',
    description: 'Building responsive and user-friendly websites using modern web technologies to create accessible and engaging digital experiences.',
    icon: faCode
  },
  {
    title: 'Backend Development',
    description: 'Developing server-side applications and REST APIs using technologies such as Python, Django and Java with Spring Boot.',
    icon: faServer
  },
  {
    title: 'Database Development',
    description: 'Designing and working with relational databases to organize, manage and retrieve application data efficiently.',
    icon: faDatabase
  },
  {
    title: 'Software Testing',
    description: 'Testing applications, identifying bugs, checking functionality and reporting issues to help improve software quality.',
    icon: faBug
  },
  {
    title: 'Application Development',
    description: 'Developing practical software applications that address specific problems and provide useful solutions to users.',
    icon: faLaptopCode
  },
  {
    title: 'Technical Problem-Solving',
    description: 'Analyzing technical challenges, troubleshooting application issues and exploring effective ways to improve existing systems.',
    icon: faLightbulb
  }
]
</script>

<template>
  <section
    id="services"
    class="scroll-mt-20 bg-gray-50 px-6 py-20"
  >
    <!-- Section Heading -->
    <div class="mx-auto mb-16 max-w-7xl text-center">
      <h3 class="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-500">
        What I Do
      </h3>

      <h2 class="text-3xl font-bold tracking-wide text-gray-900 md:text-4xl">
        My Services
      </h2>
    </div>

    <!-- Services Grid -->
    <div class="mx-auto grid max-w-7xl grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">

      <div
        v-for="service in services"
        :key="service.title"
        class="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm"
      >
        <!-- Service Icon -->
        <div class="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-2xl text-blue-500">
          <FontAwesomeIcon :icon="service.icon" />
        </div>

        <!-- Service Title -->
        <h3 class="mb-4 text-xl font-bold text-gray-900">
          {{ service.title }}
        </h3>

        <!-- Service Description -->
        <p class="leading-7 text-gray-600">
          {{ service.description }}
        </p>

        <!-- Bottom Accent -->
        <div class="mt-7 h-1 w-10 rounded-full bg-blue-500"></div>

      </div>

    </div>
  </section>
</template>
