<script setup>
import { MENU_ITEMS } from '@/constants/constant'
import icons from '@/constants/icons'
import images from '@/constants/images'
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const isOpen = ref(false) // mobile
const isCollapsed = ref(false) // desktop

const route = useRoute()

// Check if a menu item is active based on current route
// Exact match for home ('/'), prefix match for nested routes
const isActive = (href) => {
  if (href === '/') return route.path === '/'
  return route.path.startsWith(href)
}

// Split MENU_ITEMS around the quick card:
// topMenuItems    — all items except the last 2 (rendered above the Quick Add card)
// bottomMenuItems — last 2 items always rendered below the Quick Add card
const topMenuItems = computed(() => MENU_ITEMS.slice(0, -2))
const bottomMenuItems = computed(() => MENU_ITEMS.slice(-2))
</script>

<template>
  <!-- Mobile toggle button -->
  <button
    class="lg:hidden fixed top-4 left-4 z-50 size-10 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700 shadow-sm rounded-full flex items-center justify-center"
    @click="isOpen = !isOpen"
  >
    <img
      :src="isOpen ? icons.close : icons.menu"
      class="size-5 filter-gray-500 dark:filter-gray-400"
    />
  </button>

  <!-- Backdrop -->
  <Transition name="fade">
    <div
      v-if="isOpen"
      class="lg:hidden fixed inset-0 bg-black/20 dark:bg-black/40 z-30"
      @click="isOpen = false"
    />
  </Transition>

  <!-- Sidebar -->
  <!-- will-change: width applied via inline style to avoid triggering layout on every render -->
  <aside
    :class="[
      'flex flex-col justify-between bg-white dark:bg-gray-900 border-r-[1.5px] border-gray-100 dark:border-gray-700 h-screen sticky top-0 z-40',
      'fixed lg:relative',
      isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
      isCollapsed ? 'lg:w-20 py-6 px-2' : 'lg:w-75 p-6',
    ]"
    style="
      transition:
        width 250ms ease,
        padding 250ms ease,
        transform 250ms ease;
      will-change: width, transform;
    "
  >
    <!-- Top Section -->
    <div>
      <!-- Logo -->
      <div
        :class="[
          'mb-10 mt-2 lg:mt-0',
          isCollapsed && 'flex items-center justify-center',
        ]"
      >
        <router-link to="/">
          <img
            :src="isCollapsed ? images.smallLogo : images.mainLogo"
            alt="logo"
            :class="isCollapsed ? 'w-18' : 'w-50'"
          />
        </router-link>

        <!-- Collapse toggle button (desktop only) -->
        <button
          class="hidden lg:flex absolute -right-3 top-18 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-full size-7 items-center justify-center shadow hover:cursor-pointer"
          @click="isCollapsed = !isCollapsed"
        >
          <img
            :src="icons.down"
            :class="[
              'size-4 dark:filter-gray-400',
              isCollapsed ? 'rotate-270' : 'rotate-90',
            ]"
          />
        </button>
      </div>

      <!-- Menu -->
      <div>
        <p
          v-if="!isCollapsed"
          class="font-sans text-body font-semibold text-gray-800 dark:text-gray-300 tracking-wider mb-4"
        >
          Main Menu
        </p>

        <!-- Menu is split into two slices around the Quick Add card.
             topMenuItems    = all items except the last 2 (rendered above the card)
             bottomMenuItems = last 2 items always rendered below the card -->

        <!-- Top menu slice -->
        <ul
          :class="[
            'space-y-3',
            isCollapsed &&
              'mt-4 space-y-5 flex flex-col justify-center items-center',
          ]"
        >
          <router-link
            v-for="item in topMenuItems"
            :to="item.href"
            :key="item.id"
            custom
            v-slot="{ navigate }"
          >
            <div
              @click="navigate"
              :class="[
                'flex-col items-center justify-between cursor-pointer transition px-4',
                isCollapsed
                  ? 'size-12 rounded-full flex items-center justify-center'
                  : 'gap-3 p-2 rounded-full flex-col items-center justify-between',
                // Active state: indigo bg pill for collapsed, highlighted row for expanded
                isActive(item.href)
                  ? isCollapsed
                    ? 'bg-purple-100 dark:bg-purple-900/40'
                    : 'bg-purple-50 dark:bg-purple-900/30'
                  : isCollapsed
                    ? 'hover:bg-purple-100 dark:hover:bg-purple-900/40'
                    : 'hover:bg-gray-50 dark:hover:bg-gray-800',
              ]"
            >
              <div
                :class="[
                  'flex items-center justify-between',
                  isCollapsed && 'justify-center',
                ]"
              >
                <div class="flex items-center gap-3">
                  <div class="relative group flex items-center gap-3">
                    <!-- Icon: full color when active, gray filter when inactive -->
                    <img
                      :src="item.icon"
                      alt="icon"
                      :class="[
                        'size-5 transition-all',
                        isActive(item.href)
                          ? 'filter-purple-500'
                          : 'filter-gray-500 dark:filter-gray-400',
                      ]"
                    />

                    <!-- Tooltip (collapsed mode only) -->
                    <span
                      v-if="isCollapsed"
                      class="absolute left-10 bg-gray-900 dark:bg-gray-700 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap z-50"
                    >
                      {{ item.label }}
                    </span>
                  </div>

                  <!-- Label (expanded mode only) -->
                  <span
                    v-if="!isCollapsed"
                    :class="[
                      'transition-colors',
                      isActive(item.href)
                        ? 'font-semibold text-purple-600 dark:text-purple-400'
                        : 'font-normal text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400',
                    ]"
                  >
                    {{ item.label }}
                  </span>
                </div>

                <!-- Multi-menu expand indicator -->
                <div
                  v-if="item.multiMenu && !isCollapsed"
                  class="size-5 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center"
                >
                  <img :src="icons.add" class="size-2 dark:filter-gray-400" />
                </div>
              </div>
            </div>
          </router-link>
        </ul>

        <!-- Quick Add Card — extracted from the menu loop, hidden in collapsed mode -->
        <div
          v-if="!isCollapsed"
          class="mt-6 bg-purple-50 dark:bg-purple-900/20 px-4 py-7 rounded-4xl flex flex-col items-center cursor-auto"
        >
          <div class="flex justify-center items-center -space-x-2 mb-3">
            <img
              class="size-10 rounded-full border-2 border-white dark:border-gray-800 object-cover"
              :src="images.avatar1"
              alt="user_avatar"
            />
            <img
              class="size-12 z-10 rounded-full border-2 border-white dark:border-gray-800"
              :src="images.avatar3"
              alt="user_avatar"
            />
            <img
              class="size-10 rounded-full border-2 border-white dark:border-gray-800"
              :src="images.avatar2"
              alt="user_avatar"
            />
          </div>

          <p
            class="px-2 text-body text-center font-semibold text-gray-900 dark:text-white mb-5"
          >
            Quick Add New Students
          </p>

          <button
            class="w-[85%] flex items-center gap-2 px-2 bg-purple-600 dark:bg-purple-700 text-white py-2 rounded-full hover:bg-purple-700 dark:hover:bg-purple-600 transition cursor-pointer"
          >
            <div
              class="size-8 bg-white dark:bg-purple-900 rounded-full flex justify-center items-center"
            >
              <img
                :src="icons.add"
                alt=""
                class="size-3 filter-gray-500 dark:filter-gray-300"
              />
            </div>
            <span class="text-sm font-normal">Add Students</span>
          </button>
        </div>

        <!-- Bottom 2 menu items rendered after the Quick Add card -->
        <ul
          :class="[
            'space-y-3 mt-3',
            isCollapsed &&
              'space-y-5 flex flex-col justify-center items-center',
          ]"
        >
          <router-link
            v-for="item in bottomMenuItems"
            :to="item.href"
            :key="item.id"
            custom
            v-slot="{ navigate }"
          >
            <!-- Using a div instead of router-link directly for full control over active styling -->
            <div
              @click="navigate"
              :class="[
                'flex-col items-center justify-between cursor-pointer transition',
                isCollapsed
                  ? 'size-12 rounded-full flex items-center justify-center'
                  : 'gap-3 p-2 rounded-lg flex-col items-center justify-between',
                // Active state: indigo bg pill for collapsed, highlighted row for expanded
                isActive(item.href)
                  ? isCollapsed
                    ? 'bg-purple-100 dark:bg-purple-900/40'
                    : 'bg-purple-50 dark:bg-purple-900/30'
                  : isCollapsed
                    ? 'hover:bg-purple-100 dark:hover:bg-purple-900/40'
                    : 'hover:bg-gray-50 dark:hover:bg-gray-800',
              ]"
            >
              <div
                :class="[
                  'flex items-center justify-between',
                  isCollapsed && 'justify-center',
                ]"
              >
                <div class="flex items-center gap-3">
                  <div class="relative group flex items-center gap-3">
                    <!-- Icon: full color when active, gray filter when inactive -->
                    <img
                      :src="item.icon"
                      alt="icon"
                      :class="[
                        'size-5 transition-all',
                        isActive(item.href)
                          ? 'filter-purple-500'
                          : 'filter-gray-500 dark:filter-gray-400',
                      ]"
                    />

                    <!-- Tooltip (collapsed mode only) -->
                    <span
                      v-if="isCollapsed"
                      class="absolute left-10 bg-gray-900 dark:bg-gray-700 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap z-50"
                    >
                      {{ item.label }}
                    </span>
                  </div>

                  <!-- Label (expanded mode only) -->
                  <span
                    v-if="!isCollapsed"
                    :class="[
                      'transition-colors',
                      isActive(item.href)
                        ? 'font-semibold text-purple-500 dark:text-purple-400'
                        : 'font-normal text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400',
                    ]"
                  >
                    {{ item.label }}
                  </span>
                </div>

                <!-- Multi-menu expand indicator -->
                <div
                  v-if="item.multiMenu && !isCollapsed"
                  class="size-5 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center"
                >
                  <img :src="icons.add" class="size-2 dark:filter-gray-400" />
                </div>
              </div>
            </div>
          </router-link>
        </ul>
      </div>
    </div>

    <!-- Bottom Logout -->
    <div
      class="flex items-center px-2 gap-2 mb-6 cursor-pointer text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition"
    >
      <img
        :src="icons.logout"
        alt="logout_icon"
        class="w-5 h-5 filter-red-500"
      />
      <span
        v-if="!isCollapsed"
        class="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
      >
        Log Out
      </span>
    </div>
  </aside>
</template>
<style scoped>
/* Backdrop fade transition for performance — opacity only, no layout changes */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 200ms ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
