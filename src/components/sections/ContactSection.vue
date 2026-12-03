
<script setup>
import { ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

import {
  faLocationDot,
  faPhone,
  faEnvelope,
  faPaperPlane
} from '@fortawesome/free-solid-svg-icons'

const contactInfo = [
  {
    title: 'Location',
    details: ['Kisii, Kenya'],
    icon: faLocationDot
  },
  {
    title: 'Phone Number',
    details: ['0794084764'],
    icon: faPhone
  },
  {
    title: 'Email Address',
    details: ['josephdev243@gmail.com'],
    icon: faEnvelope
  }
]

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const isSubmitting = ref(false)

function sendMessage() {
  isSubmitting.value = true

  console.log('Contact form data:', form.value)

  isSubmitting.value = false

  alert('Your message has been sent.')

  form.value = {
    name: '',
    email: '',
    subject: '',
    message: ''
  }
}
</script>

<template>
  <section id="contact" class="scroll-mt-20 bg-[var(--surface-color)] px-6 py-20">

    <!-- Section Heading -->
    <div class="mx-auto mb-16 max-w-7xl text-center">
      <h3>Get in touch</h3>
      <h2 class="text-3xl font-bold tracking-wide text-[var(--heading-color)] md:text-4xl">
        Contact Me
      </h2>
    </div>

    <!-- Main Contact Content -->
    <div class="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-12">

      <!-- Contact Information -->
      <div class="lg:col-span-5" data-aos="fade-up" data-aos-delay="200">
        <div class="h-full rounded-2xl bg-white p-8 shadow-sm">

          <h3 class="mb-4 text-2xl font-bold text-gray-900">
            Contact Info
          </h3>

          <div class="space-y-7">
            <div
              v-for="item in contactInfo"
              :key="item.title"
              class="flex items-start gap-4"
            >
              <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-500">
                <FontAwesomeIcon :icon="item.icon" />
              </div>

              <div>
                <h4 class="mb-2 font-semibold text-gray-900">
                  {{ item.title }}
                </h4>

                <p
                  v-for="detail in item.details"
                  :key="detail"
                  class="text-sm leading-6 text-gray-600"
                >
                  {{ detail }}
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <!-- Contact Form -->
      <div class="lg:col-span-7" data-aos="fade-up" data-aos-delay="300">
        <div class="rounded-2xl bg-white p-8 shadow-sm">

          <h3 class="mb-4 text-2xl font-bold text-gray-900">
            Get In Touch
          </h3>

          <form @submit.prevent="sendMessage" class="space-y-5">

            <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label for="name" class="mb-2 block text-sm font-medium text-gray-700">
                  Your Name
                </label>

                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  placeholder="Enter your name"
                  required
                  class="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
              </div>

              <div>
                <label for="email" class="mb-2 block text-sm font-medium text-gray-700">
                  Your Email
                </label>

                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  placeholder="Enter your email"
                  required
                  class="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
              </div>
            </div>

            <div>
              <label for="subject" class="mb-2 block text-sm font-medium text-gray-700">
                Subject
              </label>

              <input
                id="subject"
                v-model="form.subject"
                type="text"
                placeholder="What is this about?"
                required
                class="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
            </div>

            <div>
              <label for="message" class="mb-2 block text-sm font-medium text-gray-700">
                Message
              </label>

              <textarea
                id="message"
                v-model="form.message"
                rows="6"
                placeholder="Write your message here..."
                required
                class="w-full resize-y rounded-lg border border-gray-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              ></textarea>
            </div>

            <div class="pt-2">
              <button
                type="submit"
                :disabled="isSubmitting"
                class="inline-flex items-center gap-3 rounded-lg bg-blue-500 px-7 py-3 font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <FontAwesomeIcon :icon="faPaperPlane" />
                {{ isSubmitting ? 'Sending...' : 'Send Message' }}
              </button>
            </div>

          </form>

        </div>
      </div>

    </div>
  </section>
</template>
