<template>
  <main
    class="flex-1 overflow-y-auto h-full overflow-x-hidden px-1 md:px-3 lg:px-1 bg-white dark:bg-gray-900"
  >
    <div class="px-4 py-4 flex flex-col items-center justify-center gap-y-6">
      <Header title="Tasks Report" /><TaskToolbar />
    </div>
    <!-- taskboard -->
    <TaskBoard />
  </main>
</template>

<script setup>
import TaskBoard from '@/components/TaskBoard.vue'
import TaskToolbar from './TaskToolbar.vue'
import Header from './Header.vue'
</script>
