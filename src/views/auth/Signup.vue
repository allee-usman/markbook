<template>
  <div class="flex min-h-screen bg-white">
    <!-- Left decorative panel -->
    <div
      class="hidden lg:flex lg:w-5/12 relative overflow-hidden bg-linear-to-br from-purple-50 via-pink-50 to-purple-50 flex-col items-center justify-center p-12"
    >
      <!-- blobs -->
      <div
        class="absolute -top-16 -left-16 w-72 h-72 bg-purple-500 rounded-full opacity-40 blur-3xl"
      ></div>
      <div
        class="absolute -bottom-10 -right-10 w-64 h-64 bg-violet-700 rounded-full opacity-40 blur-3xl"
      ></div>
      <div
        class="absolute top-1/2 left-1/2 w-48 h-48 bg-fuchsia-300 rounded-full opacity-30 blur-3xl"
      ></div>

      <div class="relative z-10 w-full max-w-sm">
        <!-- logo -->
        <div class="flex items-center gap-2 mb-8">
          <img :src="images.mainLogo" class="w-50" />
        </div>

        <h2 class="text-3xl font-bold text-gray-900 leading-snug mb-3">
          Your classroom.<br />Under control.
        </h2>
        <p class="text-sm text-gray-500 leading-relaxed mb-10">
          Built for teachers who want less chaos and more clarity. Get started
          in minutes.
        </p>

        <!-- stats -->
        <div class="grid grid-cols-3 gap-3 mb-8">
          <div
            class="bg-white/80 backdrop-blur-sm border border-white rounded-2xl p-4 text-center shadow-sm"
          >
            <p class="text-xl font-bold text-gray-900">500+</p>
            <p class="text-xs text-gray-400 mt-0.5">Teachers</p>
          </div>
          <div
            class="bg-white/80 backdrop-blur-sm border border-white rounded-2xl p-4 text-center shadow-sm"
          >
            <p class="text-xl font-bold text-gray-900">12k+</p>
            <p class="text-xs text-gray-400 mt-0.5">Students</p>
          </div>
          <div
            class="bg-white/80 backdrop-blur-sm border border-white rounded-2xl p-4 text-center shadow-sm"
          >
            <p class="text-xl font-bold text-gray-900">98%</p>
            <p class="text-xs text-gray-400 mt-0.5">Satisfaction</p>
          </div>
        </div>

        <!-- testimonial -->
        <div
          class="bg-white/80 backdrop-blur-sm border border-white rounded-2xl p-4 shadow-sm"
        >
          <div class="flex items-center gap-2 mb-3">
            <div
              class="size-8 rounded-full bg-purple-200 flex items-center justify-center text-xs font-semibold text-purple-700"
            >
              SA
            </div>
            <div>
              <p class="text-xs font-medium text-gray-800">Sarah Ahmed</p>
              <p class="text-xs text-gray-400">Grade 5 Teacher, Lahore</p>
            </div>
          </div>
          <p class="text-xs text-gray-500 leading-relaxed italic">
            "markbook saves me at least an hour every day. Attendance and
            reports are now a breeze."
          </p>
        </div>
      </div>
    </div>

    <!-- Right form panel -->
    <div
      class="flex-1 flex items-center justify-center px-6 py-10 overflow-y-auto"
    >
      <div class="w-full max-w-md">
        <!-- mobile logo -->
        <div class="flex lg:hidden items-center gap-2 mb-8">
          <div
            class="size-8 bg-purple-600 rounded-xl flex items-center justify-center"
          >
            <svg
              class="size-4 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <span class="text-lg font-semibold text-gray-900">markbook</span>
        </div>

        <div class="mb-8">
          <h1 class="text-2xl font-bold text-gray-900 mb-1">
            Create your teacher account
          </h1>
          <p class="text-sm text-gray-400">
            Free to use. Set up your classroom in minutes.
          </p>
        </div>

        <!-- Google OAuth -->
        <button
          type="button"
          class="w-full flex items-center justify-center gap-3 px-5 py-3 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-colors cursor-pointer"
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
          Sign up with Google
        </button>

        <!-- divider -->
        <div class="flex items-center gap-3 my-6">
          <div class="flex-1 h-px bg-gray-100"></div>
          <span class="text-xs text-gray-300">or create with email</span>
          <div class="flex-1 h-px bg-gray-100"></div>
        </div>

        <!-- Form -->
        <form class="flex flex-col gap-4" @submit.prevent="handleSignup">
          <!-- Name row -->
          <div class="grid grid-cols-2 gap-3">
            <div class="flex flex-col gap-1.5">
              <label class="text-xs font-medium text-gray-600"
                >First name</label
              >
              <div class="relative flex items-center">
                <img
                  :src="icons.user"
                  class="size-4 filter-gray-300 absolute left-4 pointer-events-none"
                />
                <input
                  v-model="form.firstName"
                  type="text"
                  placeholder="Sarah"
                  class="w-full pl-10 pr-4 py-3 bg-gray-50 border-[1.5px] border-gray-100 rounded-full text-sm text-gray-800 placeholder-gray-300 outline-none focus:border-purple-300 focus:bg-white transition-colors"
                  required
                />
              </div>
            </div>
            <div class="flex flex-col gap-1.5">
              <label class="text-xs font-medium text-gray-600">Last name</label>
              <div class="relative flex items-center">
                <img
                  :src="icons.user"
                  class="size-4 filter-gray-300 absolute left-4 pointer-events-none"
                />
                <input
                  v-model="form.lastName"
                  type="text"
                  placeholder="Ahmed"
                  class="w-full pl-10 pr-4 py-3 bg-gray-50 border-[1.5px] border-gray-100 rounded-full text-sm text-gray-800 placeholder-gray-300 outline-none focus:border-purple-300 focus:bg-white transition-colors"
                  required
                />
              </div>
            </div>
          </div>

          <!-- School email -->
          <div class="flex flex-col gap-1.5">
            <label class="text-xs font-medium text-gray-600"
              >School email</label
            >
            <div class="relative flex items-center">
              <img
                :src="icons.mail"
                class="size-4 filter-gray-300 absolute left-4 pointer-events-none"
              />
              <input
                v-model="form.email"
                type="email"
                placeholder="teacher@school.edu"
                class="w-full pl-10 pr-4 py-3 bg-gray-50 border-[1.5px] border-gray-100 rounded-full text-sm text-gray-800 placeholder-gray-300 outline-none focus:border-purple-300 focus:bg-white transition-colors"
                required
              />
            </div>
          </div>

          <!-- School name -->
          <div class="flex flex-col gap-1.5">
            <label class="text-xs font-medium text-gray-600">School name</label>
            <div class="relative flex items-center">
              <img
                :src="icons.school"
                class="size-4 filter-gray-300 absolute left-4 pointer-events-none"
              />
              <input
                v-model="form.school"
                type="text"
                placeholder="e.g. Lahore Grammar School"
                class="w-full pl-10 pr-4 py-3 bg-gray-50 border-[1.5px] border-gray-100 rounded-full text-sm text-gray-800 placeholder-gray-300 outline-none focus:border-purple-300 focus:bg-white transition-colors"
              />
            </div>
          </div>

          <!-- Password -->
          <div class="flex flex-col gap-1.5">
            <label class="text-xs font-medium text-gray-600">Password</label>
            <div class="relative flex items-center">
              <img
                :src="icons.lock"
                class="size-4 filter-gray-300 absolute left-4 pointer-events-none"
              />
              <input
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Min. 8 characters"
                class="w-full pl-10 pr-12 py-3 bg-gray-50 border-[1.5px] border-gray-100 rounded-full text-sm text-gray-800 placeholder-gray-300 outline-none focus:border-purple-300 focus:bg-white transition-colors"
                required
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute right-4 text-gray-300 cursor-pointer transition-colors"
              >
                <img
                  v-if="!showPassword"
                  :src="icons.openEye"
                  class="size-5 filter-gray-400"
                />
                <img
                  v-else
                  :src="icons.closedEye"
                  class="size-5 filter-gray-400"
                />
              </button>
            </div>

            <!-- Password strength bar -->
            <div class="flex gap-1 mt-1">
              <div
                v-for="i in 4"
                :key="i"
                class="h-1 flex-1 my-2 rounded-full transition-colors duration-300"
                :class="strengthLevel >= i ? strengthColor : 'bg-gray-100'"
              ></div>
            </div>
            <p
              v-if="form.password"
              class="text-xs mt-0.5 transition-colors"
              :class="strengthTextColor"
            >
              {{ strengthText }}
            </p>
          </div>

          <!-- Remember me -->
          <label class="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              v-model="form.remember"
              class="size-4 rounded accent-purple-500 cursor-pointer"
            />
            <span class="text-xs text-gray-500">Keep me signed in</span>
          </label>

          <!-- Submit -->
          <button
            type="submit"
            class="w-full py-3 bg-purple-600 text-white text-sm font-medium rounded-full hover:bg-purple-700 transition-colors cursor-pointer mt-1"
          >
            Create teacher account
          </button>
        </form>

        <!-- Footer -->
        <p class="text-center text-sm text-gray-400 mt-6">
          Already have an account?
          <router-link
            to="/login"
            class="text-purple-500 font-medium hover:underline"
            >Sign in</router-link
          >
        </p>
        <p class="text-center text-xs text-gray-300 mt-3 leading-relaxed">
          By creating an account you agree to our
          <a href="#" class="text-gray-400 hover:underline">Terms of Service</a>
          and
          <a href="#" class="text-gray-400 hover:underline">Privacy Policy</a>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import images from '@/constants/images'
import icons from '@/constants/icons'

const showPassword = ref(false)
const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  school: '',
  password: '',
  remember: false,
})

const strengthLevel = computed(() => {
  const p = form.value.password
  if (!p) return 0
  let score = 0
  if (p.length >= 8) score++
  if (/[A-Z]/.test(p)) score++
  if (/[0-9]/.test(p)) score++
  if (/[^A-Za-z0-9]/.test(p)) score++
  return score
})

const strengthColor = computed(() => {
  if (strengthLevel.value <= 1) return 'bg-red-400'
  if (strengthLevel.value === 2) return 'bg-amber-400'
  if (strengthLevel.value === 3) return 'bg-blue-400'
  return 'bg-emerald-400'
})

const strengthTextColor = computed(() => {
  if (strengthLevel.value <= 1) return 'text-red-400'
  if (strengthLevel.value === 2) return 'text-amber-500'
  if (strengthLevel.value === 3) return 'text-blue-500'
  return 'text-emerald-500'
})

const strengthText = computed(() => {
  if (strengthLevel.value <= 1) return 'Weak password'
  if (strengthLevel.value === 2) return 'Fair — add numbers or symbols'
  if (strengthLevel.value === 3) return 'Good password'
  return 'Strong password'
})

const handleSignup = () => {
  console.log('Signup:', form.value)
}
</script>
