<template>
  <div
    :class="[
      'px-5 py-6 w-full rounded-3xl flex flex-col gap-y-3',
      TASK_STATUS_META[status].bg,
    ]"
  >
    <!-- header -->
    <div class="flex justify-between items-center mb-3 relative">
      <p
        class="text-sm text-gray-800 h-10 flex items-center justify-center px-4 bg-white rounded-full"
      >
        {{ category?.name }}
      </p>
      <div
        class="size-10 bg-transparent hover:bg-gray-100 cursor-pointer rounded-full flex items-center justify-center"
      >
        <img
          :src="icons.menu"
          class="size-8 filter-gray-500"
          @click="showActionDropdown"
        />
      </div>

      <ul
        v-show="actionDropdown"
        class="w-40 h-auto bg-white p-2 flex flex-col justify-center absolute top-9 right-1 shadow-md border border-gray-50 rounded-2xl"
        ref="actionDropdownRef"
      >
        <li
          v-for="item in [
            { label: 'Edit', src: icons.edit },
            { label: 'Delete', src: icons.trash },
          ]"
          :key="item.label"
          class="flex items-center gap-x-2 hover:bg-gray-200 py-2 px-2 cursor-pointer rounded-lg"
        >
          <img :src="item.src" class="size-5 filter-gray-500" /><span>{{
            item.label
          }}</span>
        </li>
      </ul>
    </div>

    <!-- body -->
    <div class="pb-2">
      <div class="pb-4">
        <h2
          class="text-xl font-medium line-clamp-1 mb-2 text-black dark:text-white"
        >
          {{ title }}
        </h2>

        <p class="line-clamp-3 text-justify text-gray-500 dark:text-gray-400">
          {{ description }}
        </p>
      </div>

      <div class="flex justify-between items-center">
        <!-- due date -->
        <div class="flex gap-x-1 items-center">
          <img :src="icons.calender" class="size-5 filter-gray-500" />
          <span class="text-sm text-gray-600">
            {{ formattedDate }}
          </span>
        </div>

        <!-- progress -->
        <div
          class="px-3 py-1 border-[1.5px] border-white rounded-full flex gap-x-1 items-center"
        >
          <img :src="icons.checklist1" class="size-4 filter-gray-500" />
          <span class="text-sm text-gray-600">
            {{ progress?.completed }}/{{ progress?.total }}
          </span>
        </div>
      </div>
    </div>

    <!-- footer -->
    <div
      class="border-t-[1.5px] border-white flex items-center justify-between pt-6"
    >
      <!-- participants -->
      <div class="flex items-center">
        <img
          v-for="user in visibleParticipants"
          :key="user.id"
          :src="user.avatarUrl"
          class="size-9 rounded-full border-2 object-cover border-white -ml-4 first:ml-0"
        />

        <div
          v-if="overflowCount > 0"
          class="size-9 rounded-full font-semibold bg-gray-200 border-2 border-white text-xs flex items-center justify-center -ml-4"
        >
          +{{ overflowCount }}
        </div>
      </div>

      <!-- stats -->
      <div class="flex gap-x-2 items-center">
        <div class="flex gap-x-1 items-center">
          <img :src="icons.eye" class="size-5 filter-gray-500" />
          <span class="text-sm text-gray-500">{{ stats?.views }}</span>
        </div>

        <div class="flex gap-x-1 items-center">
          <img :src="icons.comment" class="size-5 filter-gray-500" />
          <span class="text-sm text-gray-500">{{ stats?.comments }}</span>
        </div>

        <div class="flex gap-x-1 items-center">
          <img :src="icons.link" class="size-5 filter-gray-500" />
          <span class="text-sm text-gray-500">{{ stats?.attachments }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import icons from '@/constants/icons'
import { taskCardProps } from '@/props/task.card'
import { TASK_STATUS_META } from '@/constants/constant'
import { useClickOutside } from '@/composables/useClickOutside'

const actionDropdown = ref(false)
const actionDropdownRef = ref(null)

useClickOutside(actionDropdownRef, () => {
  actionDropdown.value = false
})

const {
  category,
  title,
  description,
  dueDate,
  progress,
  participants,
  stats,
  status,
} = defineProps(taskCardProps)

// format date - helper
const formattedDate = computed(() => {
  if (!dueDate) return ''
  const date = new Date(dueDate)
  return isNaN(date)
    ? ''
    : date.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
      })
})

// show only first 2 participants
const visibleParticipants = computed(() => participants?.slice(0, 2))

const overflowCount = computed(() =>
  participants?.length > 2 ? participants?.length - 2 : 0,
)

const showActionDropdown = () => {
  actionDropdown.value = true
}
</script>
