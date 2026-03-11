<template>
  <div
    class="flex justify-center items-center flex-col gap-y-3 bg-white dark:bg-gray-800 rounded-3xl px-3 md:px-6 py-5 border border-gray-100 dark:border-gray-700 shadow-sm w-full"
  >
    <!-- Header -->
    <div class="flex justify-between w-full items-center mb-4 px-2">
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

      <div
        class="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 size-8 rounded-full flex items-center justify-center"
      >
        <img
          :src="icons.menu"
          class="size-6 rotate-90 filter-gray-500 dark:filter-gray-400"
        />
      </div>
    </div>

    <!-- empty state -->
    <div
      v-if="tasks.length === 0"
      class="flex h-full w-full items-center justify-center mb-10"
    >
      <p class="text-gray-500 dark:text-gray-400 font-medium">No tasks yet!</p>
    </div>

    <!-- Task Rows -->
    <div
      v-else
      v-for="task in tasks"
      :key="task.id"
      :class="[
        'flex items-center gap-x-3 md:gap-x-4 px-3 md:px-5 py-4 rounded-2xl w-full',
        TASK_STATUS_META[task.status].bg,
      ]"
    >
      <!-- Color dot + Title -->
      <div class="flex items-center gap-x-3 flex-1 min-w-0">
        <div class="shrink-0">
          <input
            type="checkbox"
            class="rounded size-4 accent-gray-400 cursor-pointer bg-transparent"
          />
        </div>

        <div class="min-w-0">
          <p class="font-medium text-gray-800 truncate text-sm md:text-base">
            {{ task.title }}
          </p>
          <!-- description hidden on mobile -->
          <p class="text-xs mt-1 text-gray-400 truncate hidden sm:block">
            {{ task.description }}
          </p>
        </div>
      </div>

      <!-- Secondary info -->
      <div class="flex items-center gap-x-3 md:gap-x-4 shrink-0">
        <!-- category — hidden on mobile -->
        <div
          class="hidden md:flex px-4 py-1 bg-white/70 text-center items-center justify-center rounded-full shrink-0"
        >
          <p class="text-sm text-gray-500 truncate max-w-24">
            {{ task.category?.name }}
          </p>
        </div>

        <!-- Due Date -->
        <div class="flex gap-x-1 items-center shrink-0">
          <img :src="icons.calender" class="size-4 md:size-5 filter-gray-500" />
          <span class="text-xs md:text-sm text-gray-600 whitespace-nowrap">{{
            formatDate(task.dueDate)
          }}</span>
        </div>

        <!-- Progress — hidden on mobile -->
        <div
          class="hidden sm:flex px-3 md:px-4 py-2 border-[1.5px] border-white/70 rounded-full gap-x-1 justify-center items-center shrink-0"
        >
          <img :src="icons.checklist1" class="size-4 filter-gray-500" />
          <span class="text-xs text-gray-600"
            >{{ task.progress?.completed }} / {{ task.progress?.total }}</span
          >
        </div>

        <!-- Participants — hidden on mobile -->
        <div class="hidden sm:flex items-center shrink-0">
          <img
            v-for="user in task.participants?.slice(0, 4)"
            :key="user.id"
            :src="user.avatarUrl"
            class="size-6 md:size-7 rounded-full border-[1.5px] border-white/70 object-cover -ml-2 md:-ml-3 first:ml-0"
          />
          <div
            v-if="task.participants?.length > 2"
            class="size-6 md:size-7 rounded-full bg-white/70 border-[1.5px] border-white/70 text-xs flex items-center justify-center -ml-2 md:-ml-3"
          >
            +{{ task.participants.length - 2 }}
          </div>
        </div>

        <!-- Stats — lg and above only -->
        <div class="hidden lg:flex gap-x-2 items-center shrink-0">
          <div class="flex gap-x-1 items-center">
            <img :src="icons.eye" class="size-5 filter-gray-500" />
            <span class="text-xs text-gray-500">{{ task.stats?.views }}</span>
          </div>
          <div class="flex gap-x-1 items-center">
            <img :src="icons.comment" class="size-5 filter-gray-500" />
            <span class="text-xs text-gray-500">{{
              task.stats?.comments
            }}</span>
          </div>
          <div class="flex gap-x-1 items-center">
            <img :src="icons.link" class="size-5 filter-gray-500" />
            <span class="text-xs text-gray-500">{{
              task.stats?.attachments
            }}</span>
          </div>
        </div>

        <!-- Actions -->
        <div class="relative shrink-0">
          <img
            :src="icons.menu"
            class="size-8 cursor-pointer hover:bg-white/50 rounded-full p-0.5 filter-gray-500"
            @click="toggleDropdown(task.id)"
          />
          <ul
            v-show="openDropdown === task.id"
            class="w-36 bg-white dark:bg-gray-800 p-2 flex flex-col absolute top-8 right-0 shadow-md border border-gray-50 dark:border-gray-700 rounded-2xl z-10"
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
      </div>
    </div>

    <!-- Add Task -->
    <button
      @click="$emit('handle-add-task', status)"
      class="mt-2 py-3 bg-white dark:bg-gray-800 border-[1.5px] border-dashed border-gray-200 dark:border-gray-700 text-sm font-medium hover:border-solid rounded-full cursor-pointer w-full flex items-center justify-center gap-x-2"
    >
      <img
        :src="icons.add"
        class="size-3 filter-gray-500 dark:filter-gray-400"
      /><span class="text-gray-500 dark:text-gray-400">Add New Task</span>
    </button>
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
</script>
