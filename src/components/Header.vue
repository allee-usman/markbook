<template>
  <header class="flex flex-col bg-white dark:bg-gray-900 w-full relative">
    <!-- header -->
    <div
      class="flex flex-col gap-y-4 md:flex-row md:items-center md:justify-between w-full relative"
    >
      <div class="shrink-0">
        <h3 class="text-xl font-bold text-gray-900 dark:text-white">
          {{ title }}
        </h3>
        <p class="text-sm text-gray-500 dark:text-gray-400">{{ subtitle }}</p>
      </div>

      <!-- search bar -->
      <div
        v-if="searchbar"
        class="bg-gray-100 dark:bg-gray-800 px-2 rounded-full py-2 w-full md:w-80 lg:w-100 h-14 flex justify-between items-center focus-within:border-purple-600 focus-within:ring-1 focus-within:ring-purple-500"
      >
        <div class="px-2 flex items-center flex-1">
          <img
            :src="icons.search"
            class="size-7 filter-gray-500 dark:filter-gray-400"
          />
          <input
            type="search"
            :value="filters.searchTerm"
            :placeholder="searchbarPlaceholder ?? 'Search tasks by title'"
            class="border-none focus:outline-none px-1 flex-1 bg-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            @change="handleSearch"
            @keyup.enter="handleSearch"
            ref="searchRef"
          />
        </div>
        <!-- cmd+f hint — hidden on small screens -->
        <div
          class="hidden sm:flex bg-white dark:bg-gray-700 h-10 w-14 rounded-full gap-x-0.5 items-center justify-center"
        >
          <img
            :src="icons.command"
            class="size-4 filter-gray-500 dark:filter-gray-400"
          /><span class="text-sm text-gray-500 dark:text-gray-400">F</span>
        </div>
      </div>

      <!-- action bar -->
      <div class="flex gap-x-3 relative items-center justify-end shrink-0">
        <!-- theme toggle btn -->
        <div
          class="size-8 md:size-14 relative rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700"
          @click="themeStore.toggleTheme()"
          :title="currentMode === 'dark' ? 'Switch to light' : 'Switch to dark'"
        >
          <img
            v-if="currentMode === 'dark'"
            :src="icons.sun"
            class="size-6 md:size-7 filter-gray-500 dark:filter-gray-400"
          />
          <img
            v-else
            :src="icons.moon"
            class="size-6 md:size-8 filter-gray-500"
          />
        </div>
        <!-- notification button -->
        <div class="relative" ref="notificationDropdownRef">
          <!-- notification -->
          <div
            class="size-8 md:size-14 relative rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700"
            @click="showNotificationDropdown = !showNotificationDropdown"
          >
            <img
              :src="icons.notificationBell"
              class="size-6 md:size-7 filter-gray-500 dark:filter-gray-400"
            />
            <div
              class="size-3.5 md:size-4 rounded-full bg-red-500 absolute top-1.5 -right-1 border-2 border-white dark:border-gray-900"
            ></div>
          </div>

          <!-- notification dropown -->
          <div
            v-show="showNotificationDropdown"
            class="bg-white dark:bg-gray-800 shadow-md flex flex-col items-center gap-y-2 px-5 py-3 w-100 h-150 rounded-2xl border border-gray-100 dark:border-gray-700 z-20 justify-center absolute top-15 right-0"
          >
            <div class="flex flex-col gap-y-4 items-center justify-center">
              <img
                :src="icons.notificationBell"
                class="size-24 filter-gray-500 dark:filter-gray-400"
              />
              <p class="font-normal text-gray-500 dark:text-gray-400">
                No notifications yet!
              </p>
            </div>
          </div>
        </div>

        <!-- profile pill — show full on lg, icon-only on smaller -->
        <div
          class="border-[1.5px] border-gray-100/70 dark:border-gray-800 h-14 rounded-full flex gap-x-2 items-center justify-between hover:cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 bg-white dark:bg-gray-900 px-2"
          @click="toggleDropdown"
          ref="profileDropdownRef"
        >
          <img
            :src="images.avatar2"
            alt="User avatar"
            class="size-10 md:size-11 rounded-full bg-gray-100 dark:bg-gray-700 object-cover"
          />
          <!-- name + role — hidden below lg -->
          <div class="hidden lg:flex justify-center flex-col pr-1">
            <p class="text-sm font-bold text-gray-900 dark:text-white">
              Ali Usman
            </p>
            <p class="text-xs text-gray-500 dark:text-gray-400">Teacher</p>
          </div>

          <img
            :src="icons.down"
            :class="[
              'size-5 me-1 filter-gray-500 dark:filter-gray-400 hidden lg:block',
              profileDropdown && 'rotate-180',
            ]"
          />
        </div>

        <!-- profile dropdown -->
        <div
          v-show="profileDropdown"
          class="w-72 md:w-90 px-1 h-auto border-[1.5px] shadow-sm bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 rounded-2xl absolute right-0 top-16 flex flex-col gap-y-1 z-50"
        >
          <!-- header -->
          <div
            class="px-3 py-5 border-b border-gray-100 dark:border-gray-700 flex gap-x-2"
          >
            <img
              :src="images.avatar2"
              class="size-16 rounded-full overflow-hidden object-cover"
            />
            <div class="flex flex-1 flex-col justify-center">
              <p class="text-xl font-bold text-gray-900 dark:text-white">
                Ali Usman
              </p>
              <p class="text-sm text-gray-500 dark:text-gray-400">
                allee.usman@example.com
              </p>
            </div>
          </div>
          <!-- nav items -->
          <ul class="px-2">
            <li
              v-for="item in PROFILE_DROPDOWN_ITEMS"
              :key="item.id"
              class="flex items-center gap-x-2 rounded-xl px-2 py-3 hover:cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <img
                :src="item.icon"
                class="size-5 filter-gray-500 dark:filter-gray-400"
              />
              <p class="text-sm text-gray-700 dark:text-gray-300">
                {{ item.label }}
              </p>
            </li>
          </ul>

          <!-- logout -->
          <div
            class="border-t-[1.5px] border-gray-100 dark:border-gray-700 hover:cursor-pointer p-2"
          >
            <div
              class="flex items-center p-2 gap-x-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950 rounded-xl"
            >
              <img :src="icons.logout" class="size-5 filter-red-500" /><span
                >Logout</span
              >
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import icons from '@/constants/icons'
import images from '@/constants/images'
import { PROFILE_DROPDOWN_ITEMS } from '@/constants/constant'
import { onMounted, onUnmounted, ref } from 'vue'
import { useClickOutside } from '@/composables/useClickOutside'
import { useViewStore } from '@/stores/viewStore'
import { useThemeStore } from '@/stores/themeStore'
import { storeToRefs } from 'pinia'

defineProps({
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    required: false,
    default: new Date().toISOString().split('T')[0],
  },
  searchbar: Boolean,
  searchbarPlaceholder: String,
})

const { filters, setFilters } = useViewStore()

const profileDropdown = ref(false)
const profileDropdownRef = ref(null)
const showNotificationDropdown = ref(false)
const notificationDropdownRef = ref(null)
const searchRef = ref(null)

const themeStore = useThemeStore()
const { currentMode } = storeToRefs(themeStore)

useClickOutside(profileDropdownRef, () => {
  profileDropdown.value = false
})

const handleShortcut = (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'f') {
    e.preventDefault()
    searchRef.value?.focus()
  }
}

onMounted(() => window.addEventListener('keydown', handleShortcut))
onUnmounted(() => window.removeEventListener('keydown', handleShortcut))

const toggleDropdown = () => {
  profileDropdown.value = !profileDropdown.value
}

useClickOutside(profileDropdownRef, () => {
  profileDropdown.value = false
})
useClickOutside(notificationDropdownRef, () => {
  showNotificationDropdown.value = false
})

const handleSearch = (e) => {
  setFilters({
    ...filters,
    searchTerm: e.target.value,
  })
}
</script>
