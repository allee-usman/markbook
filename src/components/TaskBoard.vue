<template>
  <div
    :class="[
      'h-full pt-3 pb-5',
      isKanban
        ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4'
        : 'flex flex-col gap-y-8 px-2 md:px-4',
    ]"
  >
    <component
      :is="currentComponent"
      v-for="(status, index) in statusList"
      :key="status"
      :status="status"
      :meta="TASK_STATUS_META[status]"
      :isLast="index === statusList.length - 1"
      :tasks="groupedTasks[status] || []"
      @handle-add-task="handleAddTask"
    />
  </div>

  <TaskModal
    :showModal="showModal"
    @toggle-modal="toggleModal"
    @add-task="addTask"
  />
</template>

<script setup>
import { computed, onUnmounted, ref, watch } from 'vue'
import TaskColumnView from './TaskColumnView.vue'
import TaskListView from './TaskListView.vue'
import TaskTableView from './TaskTableView.vue'
import { CATEGORIES, TASK_STATUS, TASK_STATUS_META } from '@/constants/constant'
import TaskModal from '@/components/TaskModal.vue'
import { v4 as uuidv4 } from 'uuid'
import { useViewStore } from '@/stores/viewStore'
import { useTaskStore } from '@/stores/taskStore'

// global view store
const viewStore = useViewStore()
const taskStore = useTaskStore()

const showModal = ref(false)

// Dynamic components
const viewComponents = { TaskColumnView, TaskListView, TaskTableView }

const getCurrentComponent = (currentView) => {
  switch (currentView) {
    case 'board':
      return viewComponents.TaskColumnView
    case 'list':
      return viewComponents.TaskListView
    case 'table':
      return viewComponents.TaskTableView
    default:
      return viewComponents.TaskColumnView
  }
}

const currentComponent = computed(() =>
  getCurrentComponent(viewStore.currentView),
)
const isKanban = computed(() => viewStore.currentView === 'board')

const handleEsc = (event) => {
  if (event.key === 'Escape') showModal.value = false
}

watch(showModal, (isOpen) => {
  if (isOpen) window.addEventListener('keydown', handleEsc)
  else window.removeEventListener('keydown', handleEsc)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleEsc)
})

// ["todo", "in_progress", "under_review", "completed"]
const statusList = computed(() => Object.values(TASK_STATUS))

const groupedTasks = computed(() => {
  const category = viewStore.filters.category
  const searchTerm = viewStore.filters.searchTerm.trim().toLowerCase()
  const storeDate = viewStore.filters.date

  // Only apply date filter if a date is actually set
  let filterDateStr = null
  if (storeDate) {
    filterDateStr =
      typeof storeDate === 'string'
        ? storeDate.split('T')[0]
        : `${storeDate.getFullYear()}-${String(storeDate.getMonth() + 1).padStart(2, '0')}-${String(storeDate.getDate()).padStart(2, '0')}`
  }

  return taskStore.tasks
    .filter((task) => {
      const matchesCategory =
        category === 'all' || task.category.id === category

      // Skip date filter entirely if no date is selected
      const matchesDate = !filterDateStr || task.dueDate === filterDateStr

      const matchesSearch =
        !searchTerm ||
        task.title
          .toLowerCase()
          .split(' ')
          .some((word) => word.startsWith(searchTerm)) ||
        task.title.toLowerCase().includes(searchTerm)

      return matchesCategory && matchesDate && matchesSearch
    })
    .reduce((acc, task) => {
      if (!acc[task.status]) acc[task.status] = []
      acc[task.status].push(task)
      return acc
    }, {})
})
console.log(groupedTasks.value)

const handleAddTask = () => {
  toggleModal(showModal.value)
}

const toggleModal = (prevValue) => {
  showModal.value = !prevValue
}

const addTask = (newTask) => {
  const now = new Date().toISOString()
  const participantsArr = newTask.participants.split(',')

  const participants = participantsArr.map((participant) => ({
    id: uuidv4(),
    name: participant,
    avatarUrl:
      'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  }))

  const categoryData = CATEGORIES.filter((i) => i.id === newTask.category)

  const data = {
    id: uuidv4(),
    category: { id: categoryData[0].id, name: categoryData[0].label },
    title: newTask.title,
    description: newTask.description,
    dueDate: newTask.date,
    status: newTask.status,
    progress: {
      completed: newTask.completed ?? 0,
      total: newTask.total,
    },
    participants,
    stats: { views: 0, comments: 0, attachments: 0 },
    createdAt: now,
    updatedAt: now,
  }

  taskStore.addTask(data)
  showModal.value = false
  alert('New task added successfully!')
}
</script>
