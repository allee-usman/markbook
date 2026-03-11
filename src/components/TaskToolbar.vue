<template>
  <div class="w-full flex flex-wrap gap-y-3 items-center justify-between">
    <!-- left -->
    <div class="flex flex-wrap gap-2 items-center">
      <!-- date picker -->
      <DatePicker />

      <!-- category dropdown button-->
      <div
        class="flex items-center justify-between px-3 md:px-4 bg-gray-100 dark:bg-gray-800 relative min-w-32 md:min-w-40 h-10 md:h-12 rounded-full hover:cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700"
        @click="toggleCategoryDropdown"
      >
        <p
          class="text-sm flex-1 capitalize text-center text-gray-500 dark:text-gray-400 me-2 m-0 p-0 w-auto"
        >
          {{ viewStore.filters.category.replace('_', ' ') }}
        </p>
        <img
          :src="icons.down"
          :class="[
            'size-4 md:size-5 filter-gray-500 dark:filter-gray-400',
            showCategoryDropdown && 'rotate-180',
          ]"
        />

        <!-- dropdown -->
        <ul
          v-show="showCategoryDropdown"
          class="bg-white dark:bg-gray-800 border-[1.5px] rounded-2xl shadow-md border-gray-100 dark:border-gray-700 h-auto w-45 absolute top-11 md:top-13 left-0 z-100 p-2"
          ref="categoryDropdownRef"
        >
          <li
            v-for="category in CATEGORIES"
            :key="category.id"
            class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-sm text-gray-700 dark:text-gray-300"
            @click="
              viewStore.setFilters({
                ...viewStore.filters,
                category: category.id,
              })
            "
          >
            {{ category.label }}
          </li>
        </ul>
      </div>

      <!-- download -->
      <div class="relative" ref="exportDropdownRef">
        <div
          class="flex items-center justify-center px-3 md:px-4 bg-gray-100 dark:bg-gray-800 h-10 md:h-12 rounded-full hover:cursor-pointer gap-x-1 hover:bg-gray-200 dark:hover:bg-gray-700"
          @click="showExportDropdown = !showExportDropdown"
        >
          <!-- label hidden on mobile -->
          <p
            class="text-sm text-gray-500 dark:text-gray-400 hidden sm:block me-1"
          >
            Reports
          </p>
          <img
            :src="icons.download"
            class="size-4 md:size-5 filter-gray-500 dark:filter-gray-400"
          />
        </div>

        <ul
          v-show="showExportDropdown"
          class="bg-white dark:bg-gray-800 border-[1.5px] rounded-2xl shadow-md border-gray-100 dark:border-gray-700 w-45 absolute top-11 md:top-13 left-0 z-100 p-2"
        >
          <li
            v-for="format in exportFormats"
            :key="format.value"
            class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"
            @click="exportTasks(format.value)"
          >
            {{ format.label }}
          </li>
        </ul>
      </div>
    </div>

    <!-- right -->
    <div class="flex gap-x-2 justify-center">
      <!-- grid -->
      <ViewButton view="table" label="Table" :icon="icons.grid" />

      <!-- board -->
      <ViewButton
        view="board"
        label="Board"
        :icon="icons.column"
        iconClass="rotate-180 scale-x-[-1]"
      />

      <!-- list -->
      <ViewButton view="list" label="List" :icon="icons.checklist" />
    </div>
  </div>
</template>

<script setup>
import { useClickOutside } from '@/composables/useClickOutside'
import { ref } from 'vue'
import icons from '@/constants/icons'
import { useViewStore } from '@/stores/viewStore'
import ViewButton from './ViewButton.vue'
import { CATEGORIES } from '@/constants/constant'
import '@vuepic/vue-datepicker/dist/main.css'
import DatePicker from './DatePicker.vue'
import { useTaskStore } from '@/stores/taskStore'

//global store
const viewStore = useViewStore()
const taskStore = useTaskStore()

const categoryDropdownRef = ref(null)
const showCategoryDropdown = ref(false)
const showExportDropdown = ref(false)
const exportDropdownRef = ref(null)

const exportFormats = [
  { label: 'Export as CSV', value: 'csv' },
  { label: 'Export as JSON', value: 'json' },
]

useClickOutside(exportDropdownRef, () => {
  showExportDropdown.value = false
})

useClickOutside(categoryDropdownRef, () => {
  showCategoryDropdown.value = false
})

const exportTasks = (format) => {
  const tasks = taskStore.tasks

  if (format === 'csv') {
    const headers = [
      'Title',
      'Category',
      'Status',
      'Due Date',
      'Progress',
      'Views',
      'Comments',
    ]
    const rows = tasks.map((t) => [
      t.title,
      t.category.name,
      t.status,
      t.dueDate,
      `${t.progress.completed}/${t.progress.total}`,
      t.stats.views,
      t.stats.comments,
    ])
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n')
    download(csv, 'tasks.csv', 'text/csv')
  }

  if (format === 'json') {
    download(JSON.stringify(tasks, null, 2), 'tasks.json', 'application/json')
  }

  showExportDropdown.value = false
}

const download = (content, filename, type) => {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

const toggleCategoryDropdown = () => {
  showCategoryDropdown.value = !showCategoryDropdown.value
}
</script>
