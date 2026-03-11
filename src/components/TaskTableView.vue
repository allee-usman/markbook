<template>
  <div
    class="flex flex-col w-full bg-white dark:bg-gray-800 rounded-3xl px-3 md:px-6 py-5 border border-gray-100 dark:border-gray-700 shadow-sm"
  >
    <!-- Header -->
    <div class="flex justify-between items-center mb-4 px-2">
      <div class="flex items-center gap-2">
        <div :class="['size-2.5 rounded-full', meta.bg]"></div>
        <h3 class="font-semibold text-gray-900 dark:text-white">
          {{ meta.label }}
        </h3>
        <span
          class="text-xs text-center text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 rounded-xl px-2 py-1 flex items-center justify-center"
        >
          0{{ tasks.length }}
        </span>
      </div>

      <div class="flex items-center gap-2">
        <button
          @click="$emit('handle-add-task', status)"
          class="py-2 px-3 md:px-4 bg-white dark:bg-gray-800 border-[1.5px] border-dashed border-gray-200 dark:border-gray-600 text-sm font-medium hover:border-solid rounded-full cursor-pointer flex items-center gap-x-2"
        >
          <img
            :src="icons.add"
            class="size-3 filter-gray-500 dark:filter-gray-400"
          />
          <span class="text-gray-500 dark:text-gray-400 hidden sm:inline"
            >Add New Task</span
          >
        </button>

        <div
          class="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 size-8 rounded-full flex items-center justify-center"
        >
          <img
            :src="icons.menu"
            class="size-6 rotate-90 filter-gray-500 dark:filter-gray-400"
          />
        </div>
      </div>
    </div>

    <!-- Table -->
    <div
      class="w-full overflow-x-auto rounded-2xl border border-gray-100 dark:border-gray-700"
    >
      <table class="w-full text-sm">
        <!-- Table Head -->
        <thead>
          <tr
            class="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-100 dark:border-gray-700"
          >
            <!-- always visible -->
            <th
              class="text-left font-medium text-gray-400 dark:text-gray-500 py-4 px-5"
            >
              Mark/Unmark
            </th>
            <th
              class="text-left font-medium text-gray-400 dark:text-gray-500 px-5 py-4"
            >
              Task
            </th>
            <!-- hidden on mobile -->
            <th
              class="hidden md:table-cell text-left font-medium text-gray-400 dark:text-gray-500 px-5 py-4"
            >
              Category
            </th>
            <th
              class="text-left font-medium text-gray-400 dark:text-gray-500 px-5 py-4"
            >
              Due Date
            </th>
            <!-- hidden on mobile -->
            <th
              class="hidden sm:table-cell text-left font-medium text-gray-400 dark:text-gray-500 px-5 py-4"
            >
              Progress
            </th>
            <!-- hidden on mobile -->
            <th
              class="hidden sm:table-cell text-center font-medium text-gray-400 dark:text-gray-500 px-5 py-4"
            >
              Assignees
            </th>
            <!-- hidden below lg -->
            <th
              class="hidden lg:table-cell text-left font-medium text-gray-400 dark:text-gray-500 px-5 py-4"
            >
              Stats
            </th>
            <th
              class="text-left font-medium text-gray-400 dark:text-gray-500 px-5 py-4"
            >
              Actions
            </th>
          </tr>
        </thead>

        <!-- Table Body -->
        <tbody>
          <tr
            v-for="(task, index) in tasks"
            :key="task.id"
            :class="[
              'border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 h-full transition-colors duration-150',
              index === tasks.length - 1 ? 'border-b-0' : '',
            ]"
          >
            <!-- Checkbox -->
            <td class="px-5 py-4">
              <input
                type="checkbox"
                class="rounded size-3.5 accent-gray-400 cursor-pointer"
              />
            </td>

            <!-- Task Title + Description -->
            <td class="px-5 py-4 max-w-48 md:max-w-80">
              <div class="flex items-center gap-x-3">
                <div>
                  <p
                    class="font-medium text-gray-800 dark:text-gray-200 truncate"
                  >
                    {{ task.title }}
                  </p>
                  <!-- description hidden on mobile -->
                  <p
                    class="hidden sm:block text-xs mt-2 text-gray-400 dark:text-gray-500 truncate max-w-48 md:max-w-80"
                  >
                    {{ task.description }}
                  </p>
                </div>
              </div>
            </td>

            <!-- Category — hidden on mobile -->
            <td class="hidden md:table-cell px-2 py-4">
              <div class="flex items-center justify-center">
                <span
                  :class="[
                    'text-xs px-3 py-1.5 rounded-full font-medium text-gray-700',
                    TASK_STATUS_META[task.status].bg,
                  ]"
                >
                  {{ task.category?.name }}
                </span>
              </div>
            </td>

            <!-- Due Date -->
            <td class="px-5 py-4 whitespace-nowrap">
              <div class="flex items-center gap-x-1.5">
                <img
                  :src="icons.calender"
                  class="size-4 shrink-0 filter-gray-500 dark:filter-gray-400"
                />
                <span class="text-gray-600 dark:text-gray-400 text-xs">{{
                  formatDate(task.dueDate)
                }}</span>
              </div>
            </td>

            <!-- Progress — hidden on mobile -->
            <td class="hidden sm:table-cell px-6 py-4">
              <div class="flex flex-col gap-y-1.5 min-w-24">
                <div
                  class="flex justify-between text-xs text-gray-500 dark:text-gray-400"
                >
                  <span
                    >{{ task.progress?.completed }}/{{
                      task.progress?.total
                    }}</span
                  >
                  <span>{{ progressPercent(task.progress) }}%</span>
                </div>
                <div
                  class="h-1.5 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden"
                >
                  <div
                    :class="[
                      'h-full rounded-full',
                      progressBarColor(task.status),
                    ]"
                    :style="{ width: progressPercent(task.progress) + '%' }"
                  ></div>
                </div>
              </div>
            </td>

            <!-- Assignees — hidden on mobile -->
            <td class="hidden sm:table-cell px-8 py-4">
              <div class="flex items-center">
                <img
                  v-for="user in task.participants?.slice(0, 3)"
                  :key="user.id"
                  :src="user.avatarUrl"
                  class="size-7 rounded-full border-2 border-white dark:border-gray-800 object-cover -ml-2.5 first:ml-0"
                />
                <div
                  v-if="task.participants?.length > 3"
                  class="size-7 rounded-full bg-gray-100 dark:bg-gray-700 border-2 border-white dark:border-gray-800 text-xs font-medium text-gray-500 dark:text-gray-400 flex items-center justify-center -ml-2.5"
                >
                  +{{ task.participants.length - 3 }}
                </div>
              </div>
            </td>

            <!-- Stats — hidden below lg -->
            <td class="hidden lg:table-cell px-5 py-4">
              <div class="flex items-center gap-x-3">
                <div class="flex gap-x-1 items-center">
                  <img
                    :src="icons.eye"
                    class="size-4 filter-gray-500 dark:filter-gray-400"
                  />
                  <span class="text-xs text-gray-500 dark:text-gray-400">{{
                    task.stats?.views
                  }}</span>
                </div>
                <div class="flex gap-x-1 items-center">
                  <img
                    :src="icons.comment"
                    class="size-4 filter-gray-500 dark:filter-gray-400"
                  />
                  <span class="text-xs text-gray-500 dark:text-gray-400">{{
                    task.stats?.comments
                  }}</span>
                </div>
                <div class="flex gap-x-1 items-center">
                  <img
                    :src="icons.link"
                    class="size-4 filter-gray-500 dark:filter-gray-400"
                  />
                  <span class="text-xs text-gray-500 dark:text-gray-400">{{
                    task.stats?.attachments
                  }}</span>
                </div>
              </div>
            </td>

            <!-- Actions -->
            <td class="px-5 flex justify-center py-4 relative">
              <div class="relative" ref="dropdownRefs">
                <img
                  :src="icons.menu"
                  class="size-7 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full p-1 rotate-90"
                  @click="toggleDropdown(task.id)"
                />
                <ul
                  v-show="openDropdown === task.id"
                  class="w-36 bg-white dark:bg-gray-800 p-2 flex flex-col absolute top-8 right-0 shadow-md border border-gray-100 dark:border-gray-700 rounded-2xl z-10"
                >
                  <li
                    v-for="item in [
                      { label: 'Edit', src: icons.edit },
                      { label: 'Delete', src: icons.trash },
                    ]"
                    :key="item.label"
                    class="flex items-center gap-x-2 hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-2 cursor-pointer rounded-lg text-sm text-gray-700 dark:text-gray-300"
                  >
                    <img
                      :src="item.src"
                      class="size-4 filter-gray-500 dark:filter-gray-400"
                    /><span>{{ item.label }}</span>
                  </li>
                </ul>
              </div>
            </td>
          </tr>

          <!-- Empty state -->
          <tr v-if="tasks.length === 0">
            <td
              colspan="8"
              class="text-center text-gray-400 dark:text-gray-500 py-10 text-sm"
            >
              No tasks yet.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import icons from '@/constants/icons'
import { TASK_STATUS_META } from '@/constants/constant'

defineProps({
  meta: Object,
  status: String,
  tasks: Array,
})

defineEmits(['handle-add-task'])

const openDropdown = ref(null)

const toggleDropdown = (id) => {
  openDropdown.value = openDropdown.value === id ? null : id
}

const formatDate = (dueDate) => {
  if (!dueDate) return ''
  const date = new Date(dueDate)
  return isNaN(date)
    ? ''
    : date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })
}

const progressPercent = (progress) => {
  if (!progress?.total) return 0
  return Math.round((progress.completed / progress.total) * 100)
}

const progressBarColor = (status) => {
  const map = {
    todo: 'bg-blue-400',
    in_progress: 'bg-amber-400',
    done: 'bg-emerald-400',
  }
  return map[status] ?? 'bg-gray-400'
}
</script>
