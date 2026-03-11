<template>
  <div class="flex min-h-screen bg-white dark:bg-gray-900 font-sans">
    <!-- Left decorative panel -->
    <div
      class="hidden lg:flex lg:w-5/12 relative overflow-hidden bg-linear-to-br from-purple-50 via-pink-50 to-purple-50 dark:from-purple-950/50 dark:via-pink-950/30 dark:to-purple-950/50 flex-col items-center justify-center p-12"
    >
      <!-- blobs -->
      <div
        class="absolute -top-16 -left-16 w-72 h-72 bg-purple-500 rounded-full opacity-40 blur-3xl"
      ></div>
      <div
        class="absolute -bottom-10 -right-10 w-64 h-64 bg-violet-300 dark:bg-violet-700 rounded-full opacity-40 blur-3xl"
      ></div>
      <div
        class="absolute top-1/2 left-1/2 w-48 h-48 bg-pink-300 dark:bg-pink-800 rounded-full opacity-30 blur-3xl"
      ></div>

      <div class="relative z-10 w-full max-w-sm">
        <!-- logo -->
        <div class="flex items-center gap-2 mb-10">
          <img :src="images.mainLogo" class="w-50" />
        </div>

        <h2
          class="text-3xl font-bold text-gray-900 dark:text-white leading-snug mb-3"
        >
          Manage your classroom,<br />effortlessly.
        </h2>
        <p
          class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-10"
        >
          Track student attendance, monitor progress, share announcements, and
          generate reports — all from one place.
        </p>

        <!-- feature cards -->
        <div class="flex flex-col gap-3">
          <div
            class="flex items-center gap-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white dark:border-gray-700 rounded-2xl px-4 py-3 shadow-sm"
          >
            <div
              class="size-8 bg-purple-100 dark:bg-purple-900/40 rounded-xl flex items-center justify-center shrink-0"
            >
              <img :src="icons.students" class="size-5" />
            </div>
            <div>
              <p class="text-sm font-medium text-gray-800 dark:text-gray-200">
                Student Management
              </p>
              <p class="text-xs text-gray-400 dark:text-gray-500">
                Profiles, grades & performance
              </p>
            </div>
          </div>

          <div
            class="flex items-center gap-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white dark:border-gray-700 rounded-2xl px-4 py-3 shadow-sm"
          >
            <div
              class="size-8 bg-emerald-100 dark:bg-emerald-900/40 rounded-xl flex items-center justify-center shrink-0"
            >
              <img :src="icons.calender" class="size-5" />
            </div>
            <div>
              <p class="text-sm font-medium text-gray-800 dark:text-gray-200">
                Attendance Tracking
              </p>
              <p class="text-xs text-gray-400 dark:text-gray-500">
                Daily records & reports
              </p>
            </div>
          </div>

          <div
            class="flex items-center gap-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white dark:border-gray-700 rounded-2xl px-4 py-3 shadow-sm"
          >
            <div
              class="size-8 bg-amber-100 dark:bg-amber-900/40 rounded-xl flex items-center justify-center shrink-0"
            >
              <img :src="icons.announcement" class="size-5" />
            </div>
            <div>
              <p class="text-sm font-medium text-gray-800 dark:text-gray-200">
                Announcements
              </p>
              <p class="text-xs text-gray-400 dark:text-gray-500">
                Notify students instantly
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Right form panel -->
    <div class="flex-1 flex items-center justify-center px-6 py-10">
      <div class="w-full max-w-md">
        <!-- mobile logo -->
        <div class="flex lg:hidden items-center gap-2 mb-8">
          <div
            class="size-8 bg-purple-600 rounded-xl flex items-center justify-center"
          >
            <img :src="images.logo" class="w-40" />
          </div>
        </div>

        <div class="mb-8">
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-1">
            Welcome back 👋
          </h1>
          <p class="text-sm text-gray-400 dark:text-gray-500">
            Sign in to access your classroom dashboard
          </p>
        </div>

        <!-- Google OAuth -->
        <button
          type="button"
          class="w-full flex items-center justify-center gap-3 px-5 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-colors cursor-pointer"
        >
          <svg class="size-4" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Continue with Google
        </button>

        <!-- divider -->
        <div class="flex items-center gap-3 my-6">
          <div class="flex-1 h-px bg-gray-100 dark:bg-gray-700"></div>
          <span class="text-xs text-gray-300 dark:text-gray-600"
            >or sign in with email</span
          >
          <div class="flex-1 h-px bg-gray-100 dark:bg-gray-700"></div>
        </div>

        <!-- Form -->
        <form class="flex flex-col gap-4" @submit.prevent="handleLogin">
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
                v-model="form.email"
                type="email"
                placeholder="teacher@school.edu"
                class="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-800 custom-border rounded-full text-sm text-gray-800 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-600 outline-none focus:border-purple-300 dark:focus:border-purple-500 focus:bg-white dark:focus:bg-gray-700 transition-colors"
                required
              />
            </div>
          </div>

          <!-- Password -->
          <div class="flex flex-col items-end gap-1.5">
            <div class="flex justify-between items-center">
              <label
                class="text-xs font-medium text-gray-600 dark:text-gray-400"
                >Password</label
              >
            </div>
            <div class="relative flex items-center w-full">
              <svg
                class="absolute left-4 size-4 text-gray-300 dark:text-gray-600 pointer-events-none"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <input
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="••••••••"
                class="w-full pl-10 pr-12 py-3 bg-gray-50 dark:bg-gray-800 custom-border rounded-full text-sm text-gray-800 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-600 outline-none focus:border-purple-300 dark:focus:border-purple-500 focus:bg-white dark:focus:bg-gray-700 transition-colors"
                required
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute right-4 text-gray-300 dark:text-gray-600 hover:text-gray-500 dark:hover:text-gray-400 transition-colors"
              >
                <svg
                  v-if="!showPassword"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  class="size-4"
                >
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                <svg
                  v-else
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  class="size-4"
                >
                  <path
                    d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"
                  />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              </button>
            </div>
            <router-link
              to="/forgot-password"
              class="text-xs text-purple-500 dark:text-purple-400 hover:underline"
              >Forgot password?</router-link
            >
          </div>

          <!-- Remember me -->
          <label class="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              v-model="form.remember"
              class="size-4 rounded accent-purple-400 cursor-pointer"
            />
            <span class="text-xs text-gray-500 dark:text-gray-400"
              >Remember me</span
            >
          </label>

          <!-- Submit -->
          <button
            type="submit"
            class="w-full py-3 bg-purple-500 text-white text-sm font-medium rounded-full hover:bg-purple-600 transition-colors cursor-pointer mt-1"
          >
            Sign in
          </button>
        </form>

        <!-- Footer -->
        <p class="text-center text-sm text-gray-400 dark:text-gray-500 mt-6">
          New to markbook?
          <router-link
            to="/signup"
            class="text-purple-500 dark:text-purple-400 font-medium hover:underline"
            >Create an account</router-link
          >
        </p>
        <p
          class="text-center text-xs text-gray-300 dark:text-gray-600 mt-3 leading-relaxed"
        >
          By signing in you agree to our
          <a href="#" class="text-gray-400 dark:text-gray-500 hover:underline"
            >Terms of Service</a
          >
          and
          <a href="#" class="text-gray-400 dark:text-gray-500 hover:underline"
            >Privacy Policy</a
          >
        </p>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import images from '@/constants/images'
import icons from '@/constants/icons'

const showPassword = ref(false)
const form = ref({
  email: '',
  password: '',
  remember: false,
})

const handleLogin = () => {
  console.log('Login:', form.value)
}
</script>
