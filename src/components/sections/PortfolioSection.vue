
<script setup>
import cropImage from '../../assets/images/Crop.jpg'
import springBootImage from '../../assets/images/Sprin-boot.jpg'
import mindCareImage from '../../assets/images/Mind-wellness.jpg'
import healthLinkImage from '../../assets/images/Health-care.jpg'

const projects = [
  {
    image: cropImage,
    title: 'YieldPrediction',
    description: 'An AgriTech platform designed to help farmers make informed agricultural decisions. It focuses on crop yield prediction and the use of environmental and agricultural data to support better farm planning and productivity.',
    technologies: ['React', 'TypeScript', 'Django', 'PostgreSQL'],
    github: 'https://github.com/josephdev243/YieldPrediction'
  },
  {
    image: springBootImage,
    title: 'Springboot-store',
    description: 'A Java backend development project built with Spring Boot. It explores server-side application development, RESTful web services, and the structure of a Spring-based application.',
    technologies: ['Java', 'Spring Boot', 'Maven', 'REST APIs'],
    github: 'https://github.com/josephdev243/springboot-store'
  },
  {
    image: mindCareImage,
    title: 'MindCare',
    description: 'A mental wellness project focused on making digital support more accessible through useful software features and user-friendly digital experiences.',
    technologies: ['Software Development', 'UI Design'],
    github: ''
  },
  {
    image: healthLinkImage,
    title: 'HealthLink',
    description: 'A healthcare-focused software project aimed at using technology to improve access to health-related information and services through a connected digital experience.',
    technologies: ['Software Development', 'Web Technologies'],
    github: 'https://github.com/josephdev243/HealthLinkAI'
  }
]
</script>

<template>
  <section
    id="portfolio"
    class="scroll-mt-20 bg-white px-6 py-20"
  >
    <!-- Section Heading -->
    <div class="mx-auto mb-16 max-w-7xl text-center">
      <h3 class="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-500">
        My Recent Work
      </h3>

      <h2 class="text-3xl font-bold tracking-wide text-gray-900 md:text-4xl">
        My Portfolio
      </h2>
    </div>

    <!-- Projects Grid -->
    <div class="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-2">

      <div
        v-for="project in projects"
        :key="project.title"
        class="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
      >
        <!-- Project Image -->
        <div class="bg-white p-4">
          <div class="h-56 overflow-hidden rounded-xl bg-gray-100">
            <img
              :src="project.image"
              :alt="project.title"
              class="h-full w-full rounded-xl object-cover"
            >
          </div>
        </div>

        <!-- Project Information -->
        <div class="p-6">

          <h3 class="mb-3 text-xl font-bold text-gray-900">
            {{ project.title }}
          </h3>

          <p class="mb-6 leading-7 text-gray-600">
            {{ project.description }}
          </p>

          <!-- Technologies -->
          <div class="mb-6 flex flex-wrap gap-2">
            <span
              v-for="technology in project.technologies"
              :key="technology"
              class="rounded-md bg-gray-100 px-3 py-2 text-xs font-medium text-gray-600"
            >
              {{ technology }}
            </span>
          </div>

          <!-- Project Link -->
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

            <span
              v-else
              class="text-sm text-gray-400"
            >
              Project details coming soon
            </span>

          </div>
        </div>
      </div>

    </div>
  </section>
</template>
