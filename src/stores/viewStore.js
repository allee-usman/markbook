// stores/viewStore.js
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useViewStore = defineStore('view', () => {
  const currentView = ref('board')
  const filters = ref({
    // date: new Date().toISOString().split('T')[0], // "2026-03-06"
    date: null, // "2026-03-06"
    category: 'all',
    searchTerm: '', // initially null
  })


  const setView = (view) => {
    currentView.value = view
  }
  const setFilters = (newFilters) => {
    filters.value = newFilters
  }

  return { currentView, setView, filters, setFilters, }
})