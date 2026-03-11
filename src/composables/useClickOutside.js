import { onMounted, onUnmounted } from 'vue'

export function useClickOutside(refElement, callback) {
  const listener = (event) => {
    if (!refElement.value || refElement.value.contains(event.target)) {
      return
    }

    callback(event)
  }

  onMounted(() => document.addEventListener('mousedown', listener))
  onUnmounted(() => document.removeEventListener('mousedown', listener))
}