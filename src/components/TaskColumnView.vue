<template>
  <div
    class="relative flex flex-col bg-white dark:bg-gray-900 px-3 md:px-6 py-4 h-full"
  >
    <!-- Gradient top Border -->
    <div
      class="absolute top-0 h-[1.5px] w-full bg-linear-to-r from-transparent via-gray-100 dark:via-gray-700 to-transparent"
    ></div>

    <!-- Gradient Right Border -->
    <div
      v-if="!isLast"
      class="absolute top-0 right-0 w-[1.5px] h-full bg-linear-to-b from-transparent via-gray-100 dark:via-gray-700 to-transparent"
    ></div>

    <!-- Header -->
    <div class="flex justify-between items-center mb-8">
      <div class="flex items-center gap-2">
        <div :class="['size-2.5 rounded-full', meta.bg]"></div>
        <h3
          class="font-semibold text-sm md:text-base text-gray-900 dark:text-white"
        >
          {{ meta.label }}
        </h3>
        <span
          class="text-xs text-center text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 rounded-xl w-auto h-auto px-2 py-1 flex items-center justify-center"
        >
          0{{ tasks.length }}</span
        >
      </div>

      <div
        class="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 size-8 rounded-full flex items-center justify-center"
      >
        <img
          :src="icons.menu"
          class="size-6 rotate-90 filter-gray-500 dark:filter-gray-400"
        />
      </div>
    </div>

    <!-- Add Task -->
    <button
      @click="$emit('handle-add-task', status)"
      class="mb-6 py-3 bg-white dark:bg-gray-900 border-[1.5px] border-dashed border-gray-200 dark:border-gray-700 text-sm font-medium hover:border-solid rounded-full cursor-pointer flex items-center justify-center gap-x-2"
    >
      <img
        :src="icons.add"
        class="size-3 filter-gray-500 dark:filter-gray-400"
      /><span class="text-gray-500 dark:text-gray-400">Add New Task</span>
    </button>

    <!-- empty state -->
    <div
      v-if="tasks.length === 0"
      class="flex h-full w-full items-center justify-center"
    >
      <p class="text-gray-500 dark:text-gray-400 font-medium">No tasks yet!</p>
    </div>

    <!-- Task List -->
    <div v-else class="flex flex-col gap-4 overflow-y-auto">
      <TaskCard v-for="task in tasks" :key="task.id" v-bind="task" />
    </div>
  </div>
</template>
<script setup>
import icons from '@/constants/icons'
import TaskCard from './TaskCard.vue'

defineProps({
  meta: Object,
  status: String,
  isLast: Boolean,
  tasks: Array,
})

defineEmits(['handle-add-task'])
</script>
