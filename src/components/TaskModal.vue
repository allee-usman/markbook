<template>
  <!-- Overlay -->
  <div
    v-show="showModal"
    class="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-200"
  >
    <!-- Modal -->
    <div
      class="bg-white dark:bg-gray-800 w-full max-w-2xl rounded-2xl shadow-xl p-6 max-h-[90vh] overflow-y-auto"
    >
      <!-- Header -->
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-semibold text-gray-900 dark:text-white">
          Create New Task
        </h2>
        <div
          class="size-10 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full flex justify-center items-center"
          @click="$emit('toggle-modal', showModal)"
          @keydown.esc="$emit('toggle-modal', showModal)"
        >
          <img :src="icons.close" class="size-6 dark:filter-gray-400" />
        </div>
      </div>

      <!-- Form -->
      <form @submit.prevent="handleSubmit" class="flex flex-col gap-5">
        <!-- Title -->
        <div>
          <label
            for="title"
            class="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300"
            >Title <span class="text-red-500 text-body ml-1">*</span></label
          >
          <input
            type="text"
            placeholder="Enter task title"
            class="w-full border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-500 focus:outline-none focus:ring-[1.5px] focus:ring-purple-400"
            name="title"
            id="title"
            v-model="formData.title"
          />
        </div>

        <!-- Description -->
        <div>
          <label
            for="description"
            class="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300"
            >Description<span class="text-red-500 text-body ml-1"
              >*</span
            ></label
          >
          <textarea
            rows="3"
            placeholder="Enter task description"
            class="w-full border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-500 focus:outline-none focus:ring-[1.5px] focus:ring-purple-400"
            id="description"
            name="description"
            v-model="formData.description"
          ></textarea>
        </div>

        <!-- Category + Status -->
        <div class="grid grid-cols-2 gap-4">
          <!-- Category -->
          <div>
            <label
              for="category"
              class="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300"
              >Category
              <span class="text-red-500 text-body ml-1">*</span></label
            >
            <select
              class="w-full border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-[1.5px] focus:ring-purple-400"
              id="category"
              name="category"
              v-model="formData.category"
            >
              <option
                v-for="category in CATEGORIES"
                :key="category.value"
                :value="category.value"
              >
                {{ category.label }}
              </option>
            </select>
          </div>

          <!-- Status -->
          <div>
            <label
              for="status"
              class="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300"
              >Status<span class="text-red-500 text-body ml-1">*</span></label
            >
            <select
              class="w-full border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-[1.5px] focus:ring-purple-400"
              id="status"
              name="status"
              v-model="formData.status"
            >
              <option value="todo" selected>To Do</option>
            </select>
          </div>
        </div>

        <!-- Due Date -->
        <div>
          <label
            for="date"
            class="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300"
            >Due Date <span class="text-red-500 text-body ml-1">*</span></label
          >
          <input
            type="date"
            id="date"
            name="date"
            class="w-full border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-[1.5px] focus:ring-purple-400"
            v-model="formData.date"
          />
        </div>

        <!-- Progress -->
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label
              for="completed"
              class="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300"
              >Completed</label
            >
            <input
              type="number"
              name="completed"
              id="completed"
              min="0"
              class="w-full border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-[1.5px] focus:ring-purple-400"
              v-model="formData.completed"
            />
          </div>
          <div>
            <label
              for="total"
              class="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300"
              >Total<span class="text-red-500 text-body ml-1">*</span></label
            >
            <input
              type="number"
              min="1"
              name="total"
              id="total"
              class="w-full border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-[1.5px] focus:ring-purple-400"
              v-model="formData.total"
            />
          </div>
        </div>

        <!-- Participants -->
        <div>
          <label
            for="participants"
            class="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300"
            >Participants</label
          >
          <input
            type="text"
            id="participants"
            name="participants"
            placeholder="Add participants (comma separated)"
            class="w-full border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-500 focus:outline-none focus:ring-[1.5px] focus:ring-purple-400"
            v-model="formData.participants"
          />
        </div>

        <!-- Footer Buttons -->
        <div class="flex justify-end gap-3 pt-4">
          <button
            type="button"
            class="px-5 py-3 rounded-full border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
            @click="$emit('toggle-modal', showModal)"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="px-5 py-3 rounded-full bg-purple-500 text-white hover:bg-purple-800 cursor-pointer"
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
<script setup>
import icons from '@/constants/icons'
import { CATEGORIES } from '@/constants/constant'
import { reactive } from 'vue'

const formData = reactive({
  title: 'Essay Outline Draft',
  description:
    'Create a structured outline for the argumentative essay on climate change.',
  category: 'english',
  status: 'todo',
  date: '',
  completed: '0',
  total: '12',
  participants: 'Ali, Ali Usman, Nofil',
})

const { showModal } = defineProps({
  showModal: Boolean,
})

const emits = defineEmits(['toggle-modal', 'add-task'])

const handleSubmit = () => {
  if (
    !formData.title ||
    !formData.description ||
    !formData.category ||
    !formData.status ||
    !formData.date ||
    !formData.total
  ) {
    alert('Fill all required fields!')
    return
  }
  emits('add-task', formData)
}
</script>
