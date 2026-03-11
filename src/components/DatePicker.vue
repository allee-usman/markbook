<script setup>
import { computed, ref } from 'vue'
import { VueDatePicker } from '@vuepic/vue-datepicker'
import '@vuepic/vue-datepicker/dist/main.css'
import icons from '@/constants/icons'
import { useViewStore } from '@/stores/viewStore'
import { useThemeStore } from '@/stores/themeStore'

const themeStore = useThemeStore()

const viewStore = useViewStore()
const showDropdown = ref(false)
const date = ref(viewStore.filters.date)

const formattedDate = computed(() => {
  if (!date.value) return 'Pick date'
  return new Date(date.value).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: '2-digit',
  })
})

const handleDateChange = (val) => {
  ;((date.value = val),
    viewStore.setFilters({
      ...viewStore.filters,
      date: val,
    }))
  showDropdown.value = false
}
</script>

<template>
  <div class="relative">
    <div
      @click="showDropdown = !showDropdown"
      class="h-12 w-30 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center hover:cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
    >
      <img
        :src="icons.calender"
        class="size-5 filter-gray-500 dark:filter-gray-400 mr-0.5"
      />
      <span class="text-gray-500 dark:text-gray-400 text-sm">{{
        formattedDate
      }}</span>
    </div>

    <!-- Dropdown — v-show keeps picker mounted so inline mode works correctly -->
    <div
      v-show="showDropdown"
      class="p-3 bg-white dark:bg-gray-800 w-75 absolute top-14 left-0 z-10 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 date-filter-picker"
    >
      <VueDatePicker
        :model-value="date"
        @update:model-value="handleDateChange"
        auto-apply
        model-type="iso"
        :enable-time-picker="false"
        :teleport="false"
        inline
        :clearable="false"
        :week-start="1"
        :dark="themeStore.currentMode === 'dark'"
      />
    </div>
  </div>
</template>

<style>
/* Wrapper — Light theme */
.date-filter-picker .dp__theme_light {
  --dp-background-color: #ffffff;
  --dp-text-color: #1f2937;
  --dp-hover-color: #f3f4f6;
  --dp-hover-text-color: #1f2937;
  --dp-hover-icon-color: #6b7280;
  --dp-primary-color: #1f2937;
  --dp-primary-disabled-color: #9ca3af;
  --dp-primary-text-color: #ffffff;
  --dp-secondary-color: #f3f4f6;
  --dp-border-color: transparent;
  --dp-menu-border-color: transparent;
  --dp-border-color-hover: transparent;
  --dp-border-color-focus: transparent;
  --dp-disabled-color: #e5e7eb;
  --dp-disabled-color-text: #d1d5db;
  --dp-scroll-bar-background: #f3f4f6;
  --dp-scroll-bar-color: #d1d5db;
  --dp-success-color: #10b981;
  --dp-icon-color: #6b7280;
  --dp-danger-color: #ef4444;
  --dp-highlight-color: #f3f4f6;
  --dp-range-between-dates-background-color: #f3f4f6;
  --dp-range-between-dates-text-color: #1f2937;
}

/* Wrapper — Dark theme */
.date-filter-picker .dp__theme_dark {
  --dp-background-color: #1f2937;
  --dp-text-color: #f3f4f6;
  --dp-hover-color: #374151;
  --dp-hover-text-color: #f9fafb;
  --dp-hover-icon-color: #9ca3af;
  --dp-primary-color: #a78bfa;
  --dp-primary-disabled-color: #6b7280;
  --dp-primary-text-color: #ffffff;
  --dp-secondary-color: #374151;
  --dp-border-color: transparent;
  --dp-menu-border-color: transparent;
  --dp-border-color-hover: transparent;
  --dp-border-color-focus: transparent;
  --dp-disabled-color: #374151;
  --dp-disabled-color-text: #6b7280;
  --dp-scroll-bar-background: #374151;
  --dp-scroll-bar-color: #4b5563;
  --dp-success-color: #10b981;
  --dp-icon-color: #9ca3af;
  --dp-danger-color: #f87171;
  --dp-highlight-color: #374151;
  --dp-range-between-dates-background-color: #374151;
  --dp-range-between-dates-text-color: #f3f4f6;
}

/* Remove outer border/shadow from the inline menu */
.date-filter-picker .dp__menu {
  border: none !important;
  box-shadow: none !important;
  border-radius: 1rem !important;
  padding: 0 !important;
  font-family: inherit !important;
}

/* Calendar cells */
.date-filter-picker .dp__calendar_item {
  border-radius: 9999px !important;
}

/* Today highlight */
.date-filter-picker .dp__today {
  border: 1.5px solid oklch(78.5% 0.115 274.713) !important;
  border-radius: 9999px !important;
}

/* Selected date */
.date-filter-picker .dp__active_date {
  background-color: oklch(58.5% 0.233 277.117) !important;
  color: #ffffff !important;
  border-radius: 9999px !important;
}

/* Nav arrows */
.date-filter-picker .dp__nav_icon {
  color: #6b7280;
}

/* Month/Year header button */
.date-filter-picker .dp__month_year_select {
  font-weight: 600;
  font-size: 0.875rem;
  color: #1f2937;
  border-radius: 3rem;
}

.date-filter-picker .dp__month_year_select:hover {
  background-color: oklch(87% 0.065 274.039);
}
</style>
