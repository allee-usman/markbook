<template>
  <div
    class="flex min-h-screen bg-white dark:bg-gray-900 font-sans items-center justify-center px-6 py-10"
  >
    <div
      class="w-full max-w-md bg-gray-50 dark:bg-gray-800 p-6 rounded-3xl custom-border"
    >
      <!-- Logo -->
      <div class="flex justify-center mb-8">
        <img :src="images.mainLogo" class="w-40" />
      </div>

      <!-- Step 1: Enter email -->
      <div v-if="step === 'email'">
        <div class="mb-8 text-center">
          <!-- Icon -->
          <div
            class="size-16 bg-purple-100 dark:bg-purple-900/40 rounded-2xl flex items-center justify-center mx-auto mb-4"
          >
            <svg
              class="size-8 text-purple-600 dark:text-purple-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            Forgot password?
          </h1>
          <p class="text-sm text-gray-400 dark:text-gray-500 leading-relaxed">
            No worries! Enter your email address and we'll send you a reset
            link.
          </p>
        </div>

        <form class="flex flex-col gap-4" @submit.prevent="handleSendLink">
          <!-- Email -->
          <div class="flex flex-col gap-1.5">
            <label class="text-xs font-medium text-gray-600 dark:text-gray-400"
              >Email address</label
            >
            <div class="relative flex items-center">
              <svg
                class="absolute left-4 size-4 text-gray-300 dark:text-gray-600 pointer-events-none"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
              >
                <path
                  d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <input
                v-model="email"
                type="email"
                placeholder="teacher@school.edu"
                required
                class="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 custom-border rounded-full text-sm text-gray-800 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-600 outline-none focus:border-purple-300 dark:focus:border-purple-500 focus:bg-white dark:focus:bg-gray-700 transition-colors"
              />
            </div>
          </div>

          <!-- Error -->
          <p
            v-if="error"
            class="text-xs text-rose-500 flex items-center gap-1.5"
          >
            <svg
              class="size-3.5 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
            {{ error }}
          </p>

          <!-- Submit -->
          <button
            type="submit"
            :disabled="loading"
            class="w-full py-3 bg-purple-500 text-white text-sm font-medium rounded-full hover:bg-purple-600 transition-colors cursor-pointer mt-1 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <span v-if="loading">Sending…</span>
            <span v-else>Send reset link</span>
          </button>
        </form>
      </div>

      <!-- Step 2: Check your email -->
      <div v-else-if="step === 'sent'" class="text-center p-4">
        <!-- Animated envelope icon -->
        <div
          class="size-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center mx-auto mb-5"
        >
          <svg
            class="size-10 text-emerald-500 dark:text-emerald-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
          >
            <path
              d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
            />
            <polyline points="22,6 12,13 2,6" />
          </svg>
        </div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Check your email
        </h1>
        <p
          class="text-sm text-gray-400 dark:text-gray-500 leading-relaxed mb-1"
        >
          We sent a password reset link to
        </p>
        <p class="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-6">
          {{ email }}
        </p>

        <!-- Resend -->
        <p class="text-xs text-gray-400 dark:text-gray-500 mb-1">
          Didn't receive it?
        </p>
        <button
          @click="handleResend"
          :disabled="resendCooldown > 0"
          class="text-sm text-purple-500 dark:text-purple-400 hover:underline disabled:opacity-50 disabled:no-underline cursor-pointer"
        >
          {{
            resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend email'
          }}
        </button>
      </div>

      <!-- Back to login -->
      <div class="mt-8 text-center">
        <router-link
          to="/login"
          class="inline-flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
        >
          <svg
            class="size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Back to sign in
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import images from '@/constants/images'

// Step: 'email' | 'sent'
const step = ref('email')
const email = ref('')
const error = ref('')
const loading = ref(false)
const resendCooldown = ref(0)

async function handleSendLink() {
  error.value = ''
  loading.value = true
  try {
    // Replace with your actual API call
    await new Promise((r) => setTimeout(r, 1200))
    step.value = 'sent'
    startResendCooldown()
  } catch (e) {
    error.value = 'Something went wrong. Please try again.'
  } finally {
    loading.value = false
  }
}

function handleResend() {
  if (resendCooldown.value > 0) return
  handleSendLink()
}

function startResendCooldown() {
  resendCooldown.value = 60
  const interval = setInterval(() => {
    resendCooldown.value--
    if (resendCooldown.value <= 0) clearInterval(interval)
  }, 1000)
}
</script>
