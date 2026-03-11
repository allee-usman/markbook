<template>
  <div
    class="flex flex-col gap-6 px-4 md:px-6 py-6 bg-white dark:bg-gray-900 min-h-full"
  >
    <!-- Page header -->
    <div
      class="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div>
        <h1 class="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
          Attendance
        </h1>
        <p class="text-sm text-gray-400 dark:text-gray-500 mt-0.5">
          {{ todayFormatted }} · Mark and track daily attendance
        </p>
      </div>
      <div class="flex gap-2 flex-wrap">
        <!-- Bulk actions -->
        <button
          @click="markAll('present')"
          class="flex items-center gap-2 px-4 py-2.5 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-700 text-sm font-medium rounded-full hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors cursor-pointer"
        >
          <svg
            class="size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
          >
            <path d="M9 11l3 3L22 4" />
            <path
              d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"
            />
          </svg>
          All Present
        </button>
        <button
          @click="markAll('absent')"
          class="flex items-center gap-2 px-4 py-2.5 bg-rose-50 dark:bg-rose-900/30 text-rose-500 dark:text-rose-400 border border-rose-200 dark:border-rose-700 text-sm font-medium rounded-full hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-colors cursor-pointer"
        >
          <svg
            class="size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
          All Absent
        </button>
        <button
          @click="saveAttendance"
          class="flex items-center gap-2 px-4 py-2.5 bg-purple-600 text-white text-sm font-medium rounded-full hover:bg-purple-700 transition-colors cursor-pointer"
        >
          <svg
            class="size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
          >
            <path
              d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"
            />
            <polyline points="17 21 17 13 7 13 7 21" />
            <polyline points="7 3 7 8 15 8" />
          </svg>
          Save Attendance
        </button>
      </div>
    </div>

    <!-- Summary stat cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div
        class="bg-white dark:bg-gray-800 rounded-3xl p-5 border border-gray-100 dark:border-gray-700 shadow-sm"
      >
        <p class="text-xs text-gray-400 dark:text-gray-500 mb-1">
          Total Students
        </p>
        <p class="text-2xl font-bold text-gray-900 dark:text-white">
          {{ students.length }}
        </p>
        <div class="mt-2 h-1 w-full bg-gray-100 dark:bg-gray-700 rounded-full">
          <div
            class="h-full bg-purple-400 rounded-full"
            style="width: 100%"
          ></div>
        </div>
      </div>
      <div
        class="bg-white dark:bg-gray-800 rounded-3xl p-5 border border-gray-100 dark:border-gray-700 shadow-sm"
      >
        <p class="text-xs text-gray-400 dark:text-gray-500 mb-1">
          Present Today
        </p>
        <p class="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
          {{ presentCount }}
        </p>
        <div class="mt-2 h-1 w-full bg-gray-100 dark:bg-gray-700 rounded-full">
          <div
            class="h-full bg-emerald-400 rounded-full transition-all"
            :style="{ width: presentPct + '%' }"
          ></div>
        </div>
      </div>
      <div
        class="bg-white dark:bg-gray-800 rounded-3xl p-5 border border-gray-100 dark:border-gray-700 shadow-sm"
      >
        <p class="text-xs text-gray-400 dark:text-gray-500 mb-1">
          Absent Today
        </p>
        <p class="text-2xl font-bold text-rose-500 dark:text-rose-400">
          {{ absentCount }}
        </p>
        <div class="mt-2 h-1 w-full bg-gray-100 dark:bg-gray-700 rounded-full">
          <div
            class="h-full bg-rose-400 rounded-full transition-all"
            :style="{ width: absentPct + '%' }"
          ></div>
        </div>
      </div>
      <div
        class="bg-white dark:bg-gray-800 rounded-3xl p-5 border border-gray-100 dark:border-gray-700 shadow-sm"
      >
        <p class="text-xs text-gray-400 dark:text-gray-500 mb-1">Late</p>
        <p class="text-2xl font-bold text-amber-500 dark:text-amber-400">
          {{ lateCount }}
        </p>
        <div class="mt-2 h-1 w-full bg-gray-100 dark:bg-gray-700 rounded-full">
          <div
            class="h-full bg-amber-400 rounded-full transition-all"
            :style="{ width: latePct + '%' }"
          ></div>
        </div>
      </div>
    </div>

    <!-- Main content: Mark list + Calendar -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <!-- Mark Attendance list (2 cols) -->
      <div
        class="lg:col-span-2 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm flex flex-col"
      >
        <!-- List header + filters -->
        <div
          class="flex flex-col sm:flex-row gap-3 p-5 border-b border-gray-100 dark:border-gray-700"
        >
          <div class="relative flex-1">
            <svg
              class="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-gray-300 dark:text-gray-600 pointer-events-none"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              v-model="searchTerm"
              type="search"
              placeholder="Search student…"
              class="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-full text-sm text-gray-700 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-500 outline-none focus:border-purple-300 dark:focus:border-purple-500 transition-colors"
            />
          </div>
          <select
            v-model="gradeFilter"
            class="px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-full text-sm text-gray-600 dark:text-gray-300 outline-none focus:border-purple-300 dark:focus:border-purple-500 cursor-pointer"
          >
            <option value="all">All Grades</option>
            <option v-for="g in grades" :key="g" :value="g">
              Grade {{ g }}
            </option>
          </select>
          <!-- Status filter tabs -->
          <div class="flex bg-gray-100 dark:bg-gray-700 rounded-full p-1 gap-1">
            <button
              v-for="tab in ['all', 'present', 'absent', 'late']"
              :key="tab"
              @click="statusTab = tab"
              :class="[
                'px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer capitalize',
                statusTab === tab
                  ? 'bg-white dark:bg-gray-600 text-gray-800 dark:text-gray-100 shadow-sm'
                  : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300',
              ]"
            >
              {{ tab }}
            </button>
          </div>
        </div>

        <!-- Student rows -->
        <div
          class="flex flex-col divide-y divide-gray-50 dark:divide-gray-700 overflow-y-auto max-h-130"
        >
          <div
            v-for="student in filteredStudents"
            :key="student.id"
            class="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
          >
            <!-- Avatar -->
            <div
              class="size-9 rounded-full overflow-hidden bg-purple-100 dark:bg-purple-900/40 shrink-0 flex items-center justify-center"
            >
              <img
                v-if="student.avatar"
                :src="student.avatar"
                class="size-full object-cover"
              />
              <span
                v-else
                class="text-sm font-semibold text-purple-600 dark:text-purple-400"
                >{{ initials(student.name) }}</span
              >
            </div>

            <!-- Name + grade -->
            <div class="flex-1 min-w-0">
              <p
                class="text-sm font-medium text-gray-800 dark:text-gray-200 truncate"
              >
                {{ student.name }}
              </p>
              <p class="text-xs text-gray-400 dark:text-gray-500">
                Grade {{ student.grade }}
              </p>
            </div>

            <!-- Status toggle buttons -->
            <div class="flex gap-1.5 shrink-0">
              <button
                v-for="opt in statusOptions"
                :key="opt.value"
                @click="setStatus(student.id, opt.value)"
                :class="[
                  'px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer',
                  todayAttendance[student.id] === opt.value
                    ? opt.activeClass
                    : 'bg-gray-50 dark:bg-gray-700 border-gray-100 dark:border-gray-600 text-gray-400 dark:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-600',
                ]"
              >
                {{ opt.label }}
              </button>
            </div>
          </div>

          <!-- empty -->
          <div
            v-if="filteredStudents.length === 0"
            class="flex flex-col items-center justify-center py-16 gap-2"
          >
            <svg
              class="size-10 text-gray-200 dark:text-gray-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
            >
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
            </svg>
            <p class="text-sm text-gray-400 dark:text-gray-500">
              No students match your filters
            </p>
          </div>
        </div>

        <!-- List footer -->
        <div
          class="px-5 py-3 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between"
        >
          <p class="text-xs text-gray-400 dark:text-gray-500">
            {{ markedCount }} / {{ students.length }} marked
          </p>
          <div class="flex items-center gap-2">
            <div class="size-2 rounded-full bg-emerald-400"></div>
            <span class="text-xs text-gray-400 dark:text-gray-500"
              >{{ presentCount }} present</span
            >
            <div class="size-2 rounded-full bg-rose-400 ml-2"></div>
            <span class="text-xs text-gray-400 dark:text-gray-500"
              >{{ absentCount }} absent</span
            >
            <div class="size-2 rounded-full bg-amber-400 ml-2"></div>
            <span class="text-xs text-gray-400 dark:text-gray-500"
              >{{ lateCount }} late</span
            >
          </div>
        </div>
      </div>

      <!-- Calendar history panel -->
      <div
        class="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm p-5 flex flex-col"
      >
        <div class="flex items-center justify-between mb-5">
          <h2 class="font-semibold text-gray-900 dark:text-white">History</h2>
          <div class="flex items-center gap-1">
            <button
              @click="prevMonth"
              class="size-7 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center cursor-pointer transition-colors"
            >
              <svg
                class="size-4 text-gray-400 dark:text-gray-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <span
              class="text-sm font-medium text-gray-700 dark:text-gray-300 w-28 text-center"
              >{{ calendarMonthLabel }}</span
            >
            <button
              @click="nextMonth"
              class="size-7 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center cursor-pointer transition-colors"
            >
              <svg
                class="size-4 text-gray-400 dark:text-gray-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Day labels -->
        <div class="grid grid-cols-7 mb-2">
          <div
            v-for="d in ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']"
            :key="d"
            class="text-center text-xs text-gray-300 dark:text-gray-600 font-medium py-1"
          >
            {{ d }}
          </div>
        </div>

        <!-- Calendar days -->
        <div class="grid grid-cols-7 gap-y-1">
          <div
            v-for="(day, i) in calendarDays"
            :key="i"
            class="flex items-center justify-center"
          >
            <div
              v-if="day"
              :class="[
                'size-8 rounded-full flex items-center justify-center text-xs font-medium cursor-pointer transition-colors relative',
                isToday(day)
                  ? 'ring-2 ring-purple-400 ring-offset-1 dark:ring-offset-gray-800'
                  : '',
                getHistoryStatus(day) === 'full'
                  ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400'
                  : getHistoryStatus(day) === 'partial'
                    ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400'
                    : getHistoryStatus(day) === 'low'
                      ? 'bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400'
                      : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700',
              ]"
            >
              {{ day }}
            </div>
          </div>
        </div>

        <!-- Legend -->
        <div
          class="mt-5 pt-4 border-t border-gray-100 dark:border-gray-700 flex flex-col gap-2"
        >
          <p class="text-xs text-gray-400 dark:text-gray-500 font-medium mb-1">
            Legend
          </p>
          <div class="flex items-center gap-2">
            <div
              class="size-3 rounded-full bg-emerald-200 dark:bg-emerald-700"
            ></div>
            <span class="text-xs text-gray-500 dark:text-gray-400"
              >≥ 80% present</span
            >
          </div>
          <div class="flex items-center gap-2">
            <div
              class="size-3 rounded-full bg-amber-200 dark:bg-amber-700"
            ></div>
            <span class="text-xs text-gray-500 dark:text-gray-400"
              >60–79% present</span
            >
          </div>
          <div class="flex items-center gap-2">
            <div class="size-3 rounded-full bg-rose-200 dark:bg-rose-700"></div>
            <span class="text-xs text-gray-500 dark:text-gray-400"
              >Below 60%</span
            >
          </div>
          <div class="flex items-center gap-2">
            <div class="size-3 rounded-full ring-2 ring-purple-400"></div>
            <span class="text-xs text-gray-500 dark:text-gray-400">Today</span>
          </div>
        </div>

        <!-- Monthly summary -->
        <div class="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
          <p class="text-xs text-gray-400 dark:text-gray-500 font-medium mb-3">
            This Month
          </p>
          <div class="flex justify-between text-center">
            <div>
              <p
                class="text-lg font-bold text-emerald-600 dark:text-emerald-400"
              >
                18
              </p>
              <p class="text-xs text-gray-400 dark:text-gray-500">
                Days recorded
              </p>
            </div>
            <div>
              <p class="text-lg font-bold text-purple-600 dark:text-purple-400">
                84%
              </p>
              <p class="text-xs text-gray-400 dark:text-gray-500">
                Avg attendance
              </p>
            </div>
            <div>
              <p class="text-lg font-bold text-rose-500 dark:text-rose-400">
                3
              </p>
              <p class="text-xs text-gray-400 dark:text-gray-500">
                Days below 60%
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, computed } from 'vue'

// date helpers
const now = new Date()
const todayFormatted = now.toLocaleDateString('en-GB', {
  weekday: 'long',
  day: '2-digit',
  month: 'long',
  year: 'numeric',
})

// students
const students = ref([
  {
    id: '1',
    name: 'Aisha Malik',
    grade: '5',
    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: '2',
    name: 'Hassan Raza',
    grade: '5',
    avatar:
      'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop',
  },
  { id: '3', name: 'Fatima Noor', grade: '6', avatar: null },
  {
    id: '4',
    name: 'Bilal Qureshi',
    grade: '4',
    avatar:
      'https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=200&auto=format&fit=crop',
  },
  { id: '5', name: 'Zara Hussain', grade: '6', avatar: null },
  { id: '6', name: 'Omar Farooq', grade: '4', avatar: null },
  {
    id: '7',
    name: 'Sana Tariq',
    grade: '5',
    avatar:
      'https://images.unsplash.com/photo-1640951613773-54706e06851d?q=80&w=200&auto=format&fit=crop',
  },
  { id: '8', name: 'Ali Imran', grade: '6', avatar: null },
  { id: '9', name: 'Nadia Saleem', grade: '4', avatar: null },
  { id: '10', name: 'Usman Ghani', grade: '5', avatar: null },
])

const grades = ['4', '5', '6', '7', '8']

// attendance state: { [studentId]: 'present' | 'absent' | 'late' }
const todayAttendance = ref({})

const statusOptions = [
  {
    value: 'present',
    label: 'P',
    activeClass: 'bg-emerald-50 border-emerald-300 text-emerald-600',
  },
  {
    value: 'absent',
    label: 'A',
    activeClass: 'bg-rose-50 border-rose-300 text-rose-500',
  },
  {
    value: 'late',
    label: 'L',
    activeClass: 'bg-amber-50 border-amber-300 text-amber-500',
  },
]

const setStatus = (id, status) => {
  todayAttendance.value[id] = status
}
const markAll = (status) => {
  students.value.forEach((s) => (todayAttendance.value[s.id] = status))
}
const saveAttendance = () => alert('Attendance saved successfully!')

// filters
const searchTerm = ref('')
const gradeFilte = ref('all')
const statusTab = ref('all')

const filteredStudents = computed(() =>
  students.value.filter((s) => {
    const matchSearch =
      !searchTerm.value ||
      s.name.toLowerCase().includes(searchTerm.value.toLowerCase())
    const matchGrade =
      gradeFilter.value === 'all' || s.grade === gradeFilter.value
    const matchStatus =
      statusTab.value === 'all' ||
      todayAttendance.value[s.id] === statusTab.value
    return matchSearch && matchGrade && matchStatus
  }),
)

// computed counts
const presentCount = computed(
  () =>
    Object.values(todayAttendance.value).filter((v) => v === 'present').length,
)
const absentCount = computed(
  () =>
    Object.values(todayAttendance.value).filter((v) => v === 'absent').length,
)
const lateCount = computed(
  () => Object.values(todayAttendance.value).filter((v) => v === 'late').length,
)
const markedCount = computed(
  () => Object.values(todayAttendance.value).filter(Boolean).length,
)
const presentPct = computed(() =>
  students.value.length
    ? Math.round((presentCount.value / students.value.length) * 100)
    : 0,
)
const absentPct = computed(() =>
  students.value.length
    ? Math.round((absentCount.value / students.value.length) * 100)
    : 0,
)
const latePct = computed(() =>
  students.value.length
    ? Math.round((lateCount.value / students.value.length) * 100)
    : 0,
)

// calendar
const calendarDate = ref(new Date(now.getFullYear(), now.getMonth(), 1))

const calendarMonthLabel = computed(() =>
  calendarDate.value.toLocaleDateString('en-GB', {
    month: 'long',
    year: 'numeric',
  }),
)

const calendarDays = computed(() => {
  const year = calendarDate.value.getFullYear()
  const month = calendarDate.value.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  // Monday-based: shift Sunday (0) to 7
  const startOffset = firstDay === 0 ? 6 : firstDay - 1
  const cells = []
  for (let i = 0; i < startOffset; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)
  return cells
})

const prevMonth = () => {
  const d = new Date(calendarDate.value)
  d.setMonth(d.getMonth() - 1)
  calendarDate.value = d
}
const nextMonth = () => {
  const d = new Date(calendarDate.value)
  d.setMonth(d.getMonth() + 1)
  calendarDate.value = d
}

const isToday = (day) => {
  const y = calendarDate.value.getFullYear()
  const m = calendarDate.value.getMonth()
  return (
    y === now.getFullYear() && m === now.getMonth() && day === now.getDate()
  )
}

// mock history
const getHistoryStatus = (day) => {
  const y = calendarDate.value.getFullYear()
  const m = calendarDate.value.getMonth()
  const date = new Date(y, m, day)
  if (date > now) return null
  if (date.getDay() === 0 || date.getDay() === 6) return null // weekends
  const seed = (y * 100 + m) * 31 + day
  const pct = ((seed * 37 + 13) % 40) + 60 // 60–100 range
  if (pct >= 80) return 'full'
  if (pct >= 60) return 'partial'
  return 'low'
}

// helpers
const initials = (name) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
</script>
