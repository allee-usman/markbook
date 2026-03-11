// stores/themeStore.js
import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useThemeStore = defineStore('theme', () => {
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)')
  const currentMode = ref(systemDark.matches ? 'dark' : 'light')

  function applyTheme(mode) {
    document.documentElement.classList.toggle('dark', mode === 'dark')
  }

  watch(currentMode, applyTheme)

  function toggleTheme() {
    currentMode.value = currentMode.value === 'light' ? 'dark' : 'light'
    console.log(currentMode.value);
  }

  return { currentMode, toggleTheme }
}, {
  persist: true
})