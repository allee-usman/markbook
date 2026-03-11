<template>
  <div
    class="flex flex-col gap-6 px-4 md:px-6 py-6 bg-white dark:bg-gray-900 min-h-full"
  >
    <!-- Header -->
    <Header
      :title="'Good morning, Ali 👋'"
      :subtitle="`${todayFormatted} · Here's what's happening in your classroom
          today.`"
    />

    <!-- Stat cards row -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="bg-white dark:bg-gray-800 rounded-4xl p-5 custom-border dark:border-gray-700 shadow-xs flex flex-col gap-3"
      >
        <div class="flex items-center justify-between">
          <div
            :class="[
              'size-12 rounded-2xl flex items-center justify-center',
              stat.iconBg,
            ]"
          >
            <img :src="stat.icon" :class="['size-5', iconColor]" />
          </div>
          <span
            :class="[
              'text-xs font-medium px-2 py-1 rounded-full',
              stat.badgeBg,
              stat.badgeText,
            ]"
          >
            {{ stat.change }}
          </span>
        </div>
        <div>
          <p class="text-2xl font-bold text-gray-900 dark:text-white">
            {{ stat.value }}
          </p>
          <p class="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
            {{ stat.label }}
          </p>
        </div>
      </div>
    </div>

    <!-- Middle row: Attendance chart + Today's schedule -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <!-- Attendance chart (takes 2 cols) -->
      <div
        class="lg:col-span-2 bg-white dark:bg-gray-800 rounded-4xl p-5 border border-gray-100 dark:border-gray-700 shadow-sm"
      >
        <div class="flex items-center justify-between mb-6">
          <div>
            <h2 class="font-semibold text-gray-900 dark:text-white">
              Attendance Overview
            </h2>
            <p class="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
              Last 7 days
            </p>
          </div>
          <div class="flex gap-4 text-xs text-gray-400 dark:text-gray-500">
            <span class="flex items-center gap-1.5">
              <span
                class="size-2 rounded-full bg-purple-600 inline-block"
              ></span
              >Present
            </span>
            <span class="flex items-center gap-1.5">
              <span
                class="size-2 rounded-full bg-fuchsia-300 inline-block"
              ></span
              >Absent
            </span>
          </div>
        </div>

        <!-- Bar chart container-->
        <div class="h-90 relative">
          <Bar :data="chartData" :options="chartOptions" />
        </div>
      </div>

      <!-- Today's schedule -->
      <div
        class="bg-white dark:bg-gray-800 rounded-3xl p-5 border border-gray-100 dark:border-gray-700 shadow-sm flex flex-col"
      >
        <div class="flex items-center justify-between mb-5">
          <div>
            <h2 class="font-semibold text-gray-900 dark:text-white">
              Today's Schedule
            </h2>
            <p class="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
              {{ dayName }}, {{ shortDate }}
            </p>
          </div>
        </div>

        <div class="flex flex-col gap-3 flex-1">
          <div
            v-for="cls in todaySchedule"
            :key="cls.subject"
            :class="[
              'flex items-center gap-3 p-3 rounded-2xl',
              cls.active
                ? 'bg-purple-50 dark:bg-purple-900/30 border border-purple-100 dark:border-purple-800'
                : 'bg-gray-50 dark:bg-gray-700/50',
            ]"
          >
            <div :class="['w-1 h-10 rounded-full shrink-0', cls.color]"></div>
            <div class="flex-1 min-w-0">
              <p
                class="text-sm font-medium text-gray-800 dark:text-gray-200 truncate"
              >
                {{ cls.subject }}
              </p>
              <p class="text-xs text-gray-400 dark:text-gray-500">
                {{ cls.time }}
              </p>
            </div>
            <span
              v-if="cls.active"
              class="text-xs bg-purple-500 text-white px-2 py-0.5 rounded-full shrink-0"
              >Now</span
            >
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom row: Donut + Announcements + Assignments -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <!-- Attendance donut -->
      <div
        class="bg-white dark:bg-gray-800 rounded-3xl p-5 border border-gray-100 dark:border-gray-700 shadow-sm flex flex-col"
      >
        <h2 class="font-semibold text-gray-900 dark:text-white mb-1">
          Today's Attendance
        </h2>
        <p class="text-xs text-gray-400 dark:text-gray-500 mb-5">
          {{
            new Date().toLocaleDateString('en-GB', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
            })
          }}
        </p>

        <!-- Doughnut chart -->
        <div class="relative size-68 mx-auto">
          <Doughnut
            :data="todayAttendanceData"
            :options="doughnutOptions"
            :plugins="[centerTextPlugin]"
          />
        </div>

        <!-- legends -->
        <div class="flex flex-col gap-2 mt-8">
          <div class="flex items-center justify-between text-sm">
            <span
              class="flex items-center gap-2 text-gray-500 dark:text-gray-400"
              ><span
                class="size-2.5 rounded-full bg-purple-500 inline-block"
              ></span
              >Present</span
            >
            <span class="font-medium text-gray-800 dark:text-gray-200"
              >28 students</span
            >
          </div>
          <div class="flex items-center justify-between text-sm">
            <span
              class="flex items-center gap-2 text-gray-500 dark:text-gray-400"
              ><span
                class="size-2.5 rounded-full bg-red-300 inline-block"
              ></span
              >Absent</span
            >
            <span class="font-medium text-gray-800 dark:text-gray-200"
              >5 students</span
            >
          </div>
          <div class="flex items-center justify-between text-sm">
            <span
              class="flex items-center gap-2 text-gray-500 dark:text-gray-400"
              ><span
                class="size-2.5 rounded-full bg-amber-300 inline-block"
              ></span
              >Late</span
            >
            <span class="font-medium text-gray-800 dark:text-gray-200"
              >3 students</span
            >
          </div>
        </div>
      </div>

      <!-- Recent announcements -->
      <div
        class="bg-white dark:bg-gray-800 rounded-3xl p-5 border border-gray-100 dark:border-gray-700 shadow-sm flex flex-col"
      >
        <div class="flex items-center justify-between mb-5">
          <div>
            <h2 class="font-semibold text-gray-900 dark:text-white">
              Announcements
            </h2>
            <p class="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
              Recent updates
            </p>
          </div>
          <button
            class="text-xs text-purple-500 hover:underline cursor-pointer"
          >
            View all
          </button>
        </div>

        <div class="flex flex-col gap-3 flex-1">
          <div
            v-for="ann in announcements"
            :key="ann.title"
            class="flex gap-3 p-3 rounded-2xl bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer"
          >
            <div
              :class="[
                'size-9 rounded-xl flex items-center justify-center shrink-0',
                ann.iconBg,
              ]"
            >
              <svg
                class="size-4"
                :class="ann.iconColor"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
                <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                <line x1="6" y1="1" x2="6" y2="4" />
                <line x1="10" y1="1" x2="10" y2="4" />
                <line x1="14" y1="1" x2="14" y2="4" />
              </svg>
            </div>
            <div class="min-w-0">
              <p
                class="text-sm font-medium text-gray-800 dark:text-gray-200 truncate"
              >
                {{ ann.title }}
              </p>
              <p class="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                {{ ann.time }}
              </p>
            </div>
          </div>
        </div>

        <button
          class="mt-4 w-full flex items-center justify-center gap-x-2 py-2.5 border-2 border-dashed border-gray-200 dark:border-gray-600 text-sm text-gray-400 dark:text-gray-500 rounded-full hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-300 dark:hover:border-gray-500 transition-colors cursor-pointer"
        >
          <img :src="icons.add" class="size-3 filter-gray-500" /> New
          <span>Announcement</span>
        </button>
      </div>

      <!-- Task / Assignment summary -->
      <div
        class="bg-white dark:bg-gray-800 rounded-3xl p-5 border border-gray-100 dark:border-gray-700 shadow-sm flex flex-col"
      >
        <div class="flex items-center justify-between mb-5">
          <div>
            <h2 class="font-semibold text-gray-900 dark:text-white">
              Assignments
            </h2>
            <p class="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
              Due this week
            </p>
          </div>
          <button
            class="text-xs text-purple-500 hover:underline cursor-pointer"
          >
            View all
          </button>
        </div>

        <div class="flex flex-col gap-3 flex-1">
          <div
            v-for="task in assignments"
            :key="task.title"
            class="flex items-center gap-3 p-3 rounded-2xl bg-gray-50 dark:bg-gray-700/50"
          >
            <input
              type="checkbox"
              :checked="task.done"
              class="size-4 accent-purple-500 rounded shrink-0 cursor-pointer"
            />
            <div class="flex-1 min-w-0">
              <p
                :class="[
                  'text-sm font-medium truncate',
                  task.done
                    ? 'line-through text-gray-400 dark:text-gray-500'
                    : 'text-gray-800 dark:text-gray-200',
                ]"
              >
                {{ task.title }}
              </p>
              <p class="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                {{ task.subject }} · Due {{ task.due }}
              </p>
            </div>
            <span
              :class="[
                'text-xs px-2 py-0.5 rounded-full font-medium shrink-0',
                task.priorityBg,
                task.priorityText,
              ]"
            >
              {{ task.priority }}
            </span>
          </div>
        </div>

        <!-- mini progress -->
        <div class="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
          <div
            class="flex justify-between text-xs text-gray-400 dark:text-gray-500 mb-1.5"
          >
            <span>Overall completion</span>
            <span class="font-medium text-gray-700 dark:text-gray-300"
              >3 / 5 done</span
            >
          </div>
          <div
            class="h-1.5 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden"
          >
            <div
              class="h-full bg-purple-500 rounded-full"
              style="width: 60%"
            ></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import Header from '@/components/Header.vue'
import {
  stats,
  todaySchedule,
  assignments,
  announcements,
  attendanceData,
  todayAttendance,
} from '@/mock/dashboard'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  ArcElement,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from 'chart.js'
import { computed } from 'vue'
import { Bar, Doughnut } from 'vue-chartjs'
import icons from '@/constants/icons'

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
)

// date helpers
const now = new Date()
const todayFormatted = now.toLocaleDateString('en-GB', {
  weekday: 'long',
  day: '2-digit',
  month: 'long',
  year: 'numeric',
})
const dayName = now.toLocaleDateString('en-GB', { weekday: 'long' })
const shortDate = now.toLocaleDateString('en-GB', {
  day: '2-digit',
  month: 'short',
})

const total =
  todayAttendance.present + todayAttendance.absent + todayAttendance.late
const presentPercentage = Math.round(
  ((todayAttendance.present + todayAttendance.late) / total) * 100,
)

//  Map data dynamically using computed for reactivity
const chartData = computed(() => ({
  labels: attendanceData.map((row) => row.day),
  datasets: [
    {
      label: 'Present',
      backgroundColor: '#9333ea',
      data: attendanceData.map((row) => row.present),
    },
    {
      label: 'Absent',
      backgroundColor: '#f5d0fe',
      data: attendanceData.map((row) => row.absent),
    },
  ],
}))

// Chart configuration (Stacked mode enabled)
const chartOptions = {
  responsive: true,
  maintainAspectRatio: false, // Essential to follow the container's height
  plugins: {
    legend: { display: false }, // Since you already built a custom legend in HTML
  },
  scales: {
    x: {
      stacked: true,
      grid: { display: false }, // Cleaner look for dashboards
    },
    y: {
      stacked: true,
      beginAtZero: true,
      ticks: { stepSize: 10 },
    },
  },
}

const todayAttendanceData = {
  labels: ['Present', 'Absent', 'Late'],
  datasets: [
    {
      // Extract values directly from todayAttendance
      data: [
        todayAttendance.present,
        todayAttendance.absent,
        todayAttendance.late,
      ],
      backgroundColor: [
        '#9333ea', // Purple (Present)
        '#f0abfc', // Pink (Absent)
        '#fcd34d', // Amber (Late)
      ],
      hoverOffset: 4,
      borderWidth: 0, // Cleaner look for doughnuts
      cutout: '70%', // Makes the center hole larger/thinner
    },
  ],
}

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    // Optional: Keeps the tooltips when you hover over slices
    tooltip: {
      enabled: true,
    },
  },
}

// custom plugin to draw text in the middle
const centerTextPlugin = {
  id: 'centerText',
  afterDatasetsDraw(chart) {
    const {
      ctx,
      chartArea: { top, width, height },
    } = chart
    ctx.save()

    // Detect dark mode
    const isDark = document.documentElement.classList.contains('dark')

    // Setup Text Style
    ctx.font = 'bold 2rem sans-serif'
    ctx.fillStyle = isDark ? '#f9fafb' : '#111827' // gray-50 : gray-900
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    // Draw Main Percentage
    ctx.fillText(
      `${presentPercentage}%`,
      width / 2 + 5,
      height / 2 + top - 3, // vertically
    )

    // Draw Small Subtitle
    ctx.font = '12px sans-serif'
    ctx.fillStyle = isDark ? '#6b7280' : '#9ca3af' // gray-500 : gray-400
    ctx.fillText('Present', width / 2, height / 2 + top + 20)

    ctx.restore()
  },
}
</script>
