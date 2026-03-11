<script setup>
import { computed } from 'vue'
import { useViewStore } from '@/stores/viewStore'

const props = defineProps({
  view: String,
  label: String,
  icon: String,
  iconClass: {
    type: String,
    default: '',
  },
})

const viewStore = useViewStore()

const isActive = computed(() => viewStore.currentView === props.view)

const buttonClass = computed(() => [
  'flex items-center justify-center gap-x-1 px-3 sm:px-4 h-10 sm:h-12 rounded-full hover:cursor-pointer transition transition-colors duration-200 ease-in-out',
  isActive.value ? 'bg-purple-500' : 'bg-pink-100 hover:bg-pink-200',
])

const setView = () => {
  viewStore.setView(props.view)
}
</script>

<template>
  <button :class="buttonClass" @click="setView" :disabled="isActive">
    <img
      :src="icon"
      :class="['size-5', isActive && 'filter-white', iconClass]"
    />
    <p
      :class="[isActive ? 'text-gray-100' : 'text-gray-900', 'hidden sm:block']"
    >
      {{ label }}
    </p>
  </button>
</template>
