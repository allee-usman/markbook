import { defineStore } from 'pinia'
import { ref } from 'vue'
import { mockTasks } from '@/mock/tasks'

export const useTaskStore = defineStore('task', () => {
  const tasks = ref(mockTasks)


  const addTask = (newTask) => {
    tasks.value.push(newTask)
  }

  return { tasks, addTask }
})