<template>
  <div
    class="flex flex-col gap-6 px-4 md:px-6 py-6 bg-white dark:bg-gray-900 min-h-full"
  >
    <!-- Page header -->
    <Header
      :title="'Announcements'"
      :subtitle="`${announcements.length} total · ${pinned.length} pinned`"
    />

    <!-- Filters + Add new btn-->
    <div class="flex items-center justify-between w-full">
      <!-- Search -->
      <div class="flex flex-wrap gap-3 w-180">
        <div class="relative flex-1 min-w-48">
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
            placeholder="Search announcements…"
            class="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-sm text-gray-700 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-600 outline-none focus:border-purple-300 dark:focus:border-purple-500 transition-colors"
          />
        </div>
        <!-- Grade filter -->
        <select
          v-model="gradeFilter"
          class="px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-sm text-gray-600 dark:text-gray-300 outline-none focus:border-purple-300 dark:focus:border-purple-500 cursor-pointer"
        >
          <option value="all">All Grades</option>
          <option v-for="g in grades" :key="g" :value="g">Grade {{ g }}</option>
        </select>
        <!-- Category filter -->
        <select
          v-model="categoryFilter"
          class="px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-sm text-gray-600 dark:text-gray-300 outline-none focus:border-purple-300 dark:focus:border-purple-500 cursor-pointer"
        >
          <option value="all">All Categories</option>
          <option v-for="c in categories" :key="c.value" :value="c.value">
            {{ c.label }}
          </option>
        </select>
      </div>
      <!-- right -->
      <div class="flex items-center justify-between gap-x-2">
        <button
          @click="openModal(null)"
          class="flex items-center gap-2 px-4 py-2.5 bg-purple-600 text-white text-sm font-medium rounded-full hover:bg-purple-700 transition-colors cursor-pointer self-start sm:self-auto"
        >
          <img :src="icons.add" class="size-3 filter-white" />
          <p>New Announcement</p>
        </button>
        <!-- Sort -->
        <div
          class="flex bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full p-1.25 gap-1"
        >
          <button
            v-for="s in ['newest', 'oldest', 'pinned']"
            :key="s"
            @click="sortBy = s"
            :class="[
              'px-3 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer capitalize',
              sortBy === s
                ? 'bg-purple-600 text-white'
                : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300',
            ]"
          >
            {{ s }}
          </button>
        </div>
      </div>
    </div>

    <!-- Pinned section -->
    <div v-if="pinnedVisible.length > 0">
      <div class="flex items-center gap-2 mb-3">
        <h2 class="text-sm font-semibold text-gray-700 dark:text-gray-300">
          Pinned
        </h2>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <AnnouncementCard
          v-for="ann in pinnedVisible"
          :key="ann.id"
          :ann="ann"
          :categories="categories"
          @pin="togglePin"
          @edit="openModal"
          @delete="deleteAnn"
          pinned
        />
      </div>
    </div>

    <!-- All announcements feed -->
    <div>
      <h2
        v-if="pinnedVisible.length > 0"
        class="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3"
      >
        All Announcements
      </h2>
      <div
        v-if="unpinnedVisible.length > 0"
        class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
      >
        <AnnouncementCard
          v-for="ann in unpinnedVisible"
          :key="ann.id"
          :ann="ann"
          :categories="categories"
          @pin="togglePin"
          @edit="openModal"
          @delete="deleteAnn"
        />
      </div>

      <!-- Empty state -->
      <div
        v-if="unpinnedVisible.length === 0 && pinnedVisible.length === 0"
        class="flex flex-col items-center justify-center py-20 gap-3 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700"
      >
        <svg
          class="size-12 text-gray-200 dark:text-gray-600"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
        >
          <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
          <line x1="6" y1="1" x2="6" y2="4" />
          <line x1="10" y1="1" x2="10" y2="4" />
          <line x1="14" y1="1" x2="14" y2="4" />
        </svg>
        <p class="text-sm font-medium text-gray-400 dark:text-gray-500">
          No announcements found
        </p>
        <button
          @click="openModal(null)"
          class="text-xs text-purple-500 hover:underline cursor-pointer"
        >
          Create one now
        </button>
      </div>
    </div>
  </div>

  <!-- Compose / Edit Modal -->
  <Teleport to="body">
    <div
      v-if="showModal"
      class="fixed inset-0 z-50 flex items-center justify-center px-4"
    >
      <div
        class="absolute inset-0 bg-black/20 dark:bg-black/50 backdrop-blur-sm"
        @click="showModal = false"
      ></div>
      <div
        class="relative bg-white dark:bg-gray-800 rounded-3xl shadow-xl w-full max-w-lg p-6 z-10 max-h-[90vh] overflow-y-auto"
      >
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-lg font-bold text-gray-900 dark:text-white">
            {{ editing ? 'Edit Announcement' : 'New Announcement' }}
          </h2>
          <button
            @click="showModal = false"
            class="size-8 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center cursor-pointer"
          >
            <svg
              class="size-4 text-gray-400 dark:text-gray-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <form class="flex flex-col gap-4" @submit.prevent="save">
          <!-- Title -->
          <div class="flex flex-col gap-1.5">
            <label class="text-xs font-medium text-gray-600 dark:text-gray-400"
              >Title</label
            >
            <input
              v-model="form.title"
              type="text"
              placeholder="Announcement title…"
              required
              class="px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-2xl text-sm text-gray-800 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-500 outline-none focus:border-purple-300 dark:focus:border-purple-500 focus:bg-white dark:focus:bg-gray-700 transition-colors"
            />
          </div>

          <!-- Body -->
          <div class="flex flex-col gap-1.5">
            <label class="text-xs font-medium text-gray-600 dark:text-gray-400"
              >Message</label
            >
            <textarea
              v-model="form.body"
              rows="4"
              placeholder="Write your announcement here…"
              required
              class="px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-2xl text-sm text-gray-800 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-500 outline-none focus:border-purple-300 dark:focus:border-purple-500 focus:bg-white dark:focus:bg-gray-700 transition-colors resize-none"
            ></textarea>
          </div>

          <!-- Category + Grade -->
          <div class="grid grid-cols-2 gap-3">
            <div class="flex flex-col gap-1.5">
              <label
                class="text-xs font-medium text-gray-600 dark:text-gray-400"
                >Category</label
              >
              <select
                v-model="form.category"
                class="px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-full text-sm text-gray-700 dark:text-gray-300 outline-none focus:border-purple-300 dark:focus:border-purple-500 cursor-pointer"
              >
                <option v-for="c in categories" :key="c.value" :value="c.value">
                  {{ c.label }}
                </option>
              </select>
            </div>
            <div class="flex flex-col gap-1.5">
              <label
                class="text-xs font-medium text-gray-600 dark:text-gray-400"
                >Target Grade</label
              >
              <select
                v-model="form.grade"
                class="px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-full text-sm text-gray-700 dark:text-gray-300 outline-none focus:border-purple-300 dark:focus:border-purple-500 cursor-pointer"
              >
                <option value="all">All Grades</option>
                <option v-for="g in grades" :key="g" :value="g">
                  Grade {{ g }}
                </option>
              </select>
            </div>
          </div>

          <!-- Pin toggle -->
          <label class="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              v-model="form.pinned"
              class="size-4 accent-purple-500 rounded cursor-pointer"
            />
            <span class="text-sm text-gray-600 dark:text-gray-400"
              >Pin this announcement</span
            >
          </label>

          <!-- Actions -->
          <div class="flex gap-3 mt-1">
            <button
              type="button"
              @click="showModal = false"
              class="flex-1 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 text-gray-600 dark:text-gray-300 text-sm font-medium rounded-full hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="flex-1 py-2.5 bg-purple-600 text-white text-sm font-medium rounded-full hover:bg-purple-700 transition-colors cursor-pointer"
            >
              {{ editing ? 'Save Changes' : 'Post Announcement' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>
<script setup>
import { ref, computed, h, resolveComponent } from 'vue'
import { v4 as uuidv4 } from 'uuid'
import icons from '@/constants/icons'
import Header from '@/components/Header.vue'

// ── constants ──
const grades = ['4', '5', '6', '7', '8']
const categories = [
  {
    value: 'general',
    label: 'General',
    bg: 'bg-purple-50 dark:bg-purple-900/30',
    text: 'text-purple-600 dark:text-purple-400',
    dot: 'bg-purple-400',
  },
  {
    value: 'academic',
    label: 'Academic',
    bg: 'bg-blue-50 dark:bg-blue-900/30',
    text: 'text-blue-600 dark:text-blue-400',
    dot: 'bg-blue-400',
  },
  {
    value: 'event',
    label: 'Event',
    bg: 'bg-purple-50 dark:bg-purple-900/30',
    text: 'text-purple-600 dark:text-purple-400',
    dot: 'bg-purple-400',
  },
  {
    value: 'urgent',
    label: 'Urgent',
    bg: 'bg-rose-50 dark:bg-rose-900/30',
    text: 'text-rose-600 dark:text-rose-400',
    dot: 'bg-rose-400',
  },
  {
    value: 'holiday',
    label: 'Holiday',
    bg: 'bg-amber-50 dark:bg-amber-900/30',
    text: 'text-amber-600 dark:text-amber-400',
    dot: 'bg-amber-400',
  },
  {
    value: 'exam',
    label: 'Exam',
    bg: 'bg-emerald-50 dark:bg-emerald-900/30',
    text: 'text-emerald-600 dark:text-emerald-400',
    dot: 'bg-emerald-400',
  },
]

// ── data ──
const announcements = ref([
  {
    id: '1',
    title: 'Parent-Teacher Meeting — March 15',
    body: 'All parents are requested to attend the scheduled parent-teacher meeting on Saturday, March 15th at 10:00 AM in the school auditorium. Kindly confirm your attendance beforehand.',
    category: 'event',
    grade: 'all',
    pinned: true,
    createdAt: new Date('2026-03-06T09:00:00'),
  },
  {
    id: '2',
    title: 'Science Lab Closed Tomorrow',
    body: 'The science laboratory will remain closed on Wednesday due to maintenance work. Science practical classes will be rescheduled. Students are advised to bring their textbooks instead.',
    category: 'general',
    grade: '5',
    pinned: false,
    createdAt: new Date('2026-03-05T14:30:00'),
  },
  {
    id: '3',
    title: 'Term Exam Schedule Released',
    body: 'The final term examination schedule has been posted on the school notice board. Exams begin March 20th. Students must bring their admit cards on the day of each exam.',
    category: 'exam',
    grade: 'all',
    pinned: true,
    createdAt: new Date('2026-03-04T11:00:00'),
  },
  {
    id: '4',
    title: 'Annual Sports Day — March 22',
    body: 'We are excited to announce our Annual Sports Day on March 22nd. Students are encouraged to participate in various events. Registration forms available from the class teacher.',
    category: 'event',
    grade: 'all',
    pinned: false,
    createdAt: new Date('2026-03-03T10:00:00'),
  },
  {
    id: '5',
    title: 'Mathematics Assignment Due Friday',
    body: 'All Grade 5 students must submit their quadratic equations worksheet by this Friday. Late submissions will not be accepted. Contact your class teacher for any queries.',
    category: 'academic',
    grade: '5',
    pinned: false,
    createdAt: new Date('2026-03-02T08:00:00'),
  },
  {
    id: '6',
    title: 'School Holiday — March 23rd',
    body: 'The school will remain closed on March 23rd on account of Pakistan Day celebrations. Regular classes will resume on Monday March 25th.',
    category: 'holiday',
    grade: 'all',
    pinned: false,
    createdAt: new Date('2026-03-01T09:00:00'),
  },
])

// ── filters ──
const searchTerm = ref('')
const gradeFilter = ref('all')
const categoryFilter = ref('all')
const sortBy = ref('newest')

const filtered = computed(() => {
  let list = [...announcements.value]
  if (searchTerm.value)
    list = list.filter(
      (a) =>
        a.title.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
        a.body.toLowerCase().includes(searchTerm.value.toLowerCase()),
    )
  if (gradeFilter.value !== 'all')
    list = list.filter(
      (a) => a.grade === 'all' || a.grade === gradeFilter.value,
    )
  if (categoryFilter.value !== 'all')
    list = list.filter((a) => a.category === categoryFilter.value)
  if (sortBy.value === 'newest') list.sort((a, b) => b.createdAt - a.createdAt)
  else if (sortBy.value === 'oldest')
    list.sort((a, b) => a.createdAt - b.createdAt)
  else list.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0))
  return list
})

const pinnedVisible = computed(() => filtered.value.filter((a) => a.pinned))
const unpinnedVisible = computed(() => filtered.value.filter((a) => !a.pinned))
const pinned = computed(() => announcements.value.filter((a) => a.pinned))

// ── actions ──
const togglePin = (id) => {
  const ann = announcements.value.find((a) => a.id === id)
  if (ann) ann.pinned = !ann.pinned
}

const deleteAnn = (id) => {
  if (confirm('Delete this announcement?'))
    announcements.value = announcements.value.filter((a) => a.id !== id)
}

// ── modal ──
const showModal = ref(false)
const editing = ref(null)
const form = ref({
  title: '',
  body: '',
  category: 'general',
  grade: 'all',
  pinned: false,
})

const openModal = (ann) => {
  if (ann) {
    editing.value = ann
    form.value = {
      title: ann.title,
      body: ann.body,
      category: ann.category,
      grade: ann.grade,
      pinned: ann.pinned,
    }
  } else {
    editing.value = null
    form.value = {
      title: '',
      body: '',
      category: 'general',
      grade: 'all',
      pinned: false,
    }
  }
  showModal.value = true
}

const save = () => {
  if (editing.value) {
    const idx = announcements.value.findIndex((a) => a.id === editing.value.id)
    if (idx !== -1)
      announcements.value[idx] = { ...announcements.value[idx], ...form.value }
  } else {
    announcements.value.unshift({
      id: uuidv4(),
      ...form.value,
      createdAt: new Date(),
    })
  }
  showModal.value = false
}

// ── AnnouncementCard inline component ──
const AnnouncementCard = {
  props: ['ann', 'categories', 'pinned'],
  emits: ['pin', 'edit', 'delete'],
  setup(props, { emit }) {
    const cat = computed(
      () =>
        props.categories.find((c) => c.value === props.ann.category) ||
        props.categories[0],
    )
    const timeAgo = computed(() => {
      const diff = Date.now() - new Date(props.ann.createdAt)
      const mins = Math.floor(diff / 60000)
      const hrs = Math.floor(mins / 60)
      const days = Math.floor(hrs / 24)
      if (days > 0) return `${days}d ago`
      if (hrs > 0) return `${hrs}h ago`
      return `${mins}m ago`
    })
    const gradeLabel = computed(() =>
      props.ann.grade === 'all' ? 'All Grades' : `Grade ${props.ann.grade}`,
    )
    return { cat, timeAgo, gradeLabel, emit }
  },
  render() {
    const { ann, cat, timeAgo, gradeLabel } = this
    return h(
      'div',
      {
        class: `bg-white dark:bg-gray-800 rounded-3xl border-[1.5px] ${ann.pinned ? 'border-purple-500 dark:border-purple-400' : 'border-gray-100 dark:border-gray-700'} shadow-sm p-5 flex flex-col gap-3 hover:shadow-md transition-shadow`,
      },
      [
        // top row
        h('div', { class: 'flex items-start justify-between gap-2' }, [
          h('div', { class: 'flex items-center gap-2 flex-wrap' }, [
            h(
              'span',
              {
                class: `text-xs font-medium px-2.5 py-1 rounded-full ${cat.bg} ${cat.text}`,
              },
              cat.label,
            ),
            h(
              'span',
              {
                class:
                  'text-xs text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-700 px-2.5 py-1 rounded-full',
              },
              gradeLabel,
            ),
            ann.pinned
              ? h(
                  'span',
                  {
                    class:
                      'text-xs text-amber-500 bg-amber-50 dark:bg-amber-900/30 px-2.5 py-1 rounded-full font-medium',
                  },
                  'Pinned',
                )
              : null,
          ]),
          h('div', { class: 'flex items-center gap-1 shrink-0' }, [
            // pin btn
            h(
              'button',
              {
                onClick: () => this.emit('pin', ann.id),
                class:
                  'size-7 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center transition-colors cursor-pointer',
                title: ann.pinned ? 'Unpin' : 'Pin',
              },
              [
                h('img', {
                  src: ann.pinned ? icons.starFilled : icons.star,
                  class: 'size-4 filter-amber-400',
                }),
              ],
            ),
            // edit btn
            h(
              'button',
              {
                onClick: () => this.emit('edit', ann),
                class:
                  'size-7 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20 flex items-center justify-center transition-colors cursor-pointer',
                title: 'Edit',
              },
              [
                h('img', {
                  src: icons.edit,
                  class: 'size-4 filter-blue-500',
                }),
              ],
            ),
            // delete btn
            h(
              'button',
              {
                onClick: () => this.emit('delete', ann.id),
                class:
                  'size-7 rounded-full hover:bg-rose-50 dark:hover:bg-rose-900/20 flex items-center justify-center transition-colors cursor-pointer',
                title: 'Delete',
              },
              [
                h('img', {
                  src: icons.trash,
                  class: 'size-4 filter-red-500',
                }),
              ],
            ),
          ]),
        ]),
        // title
        h(
          'h3',
          { class: 'font-semibold text-gray-900 dark:text-white leading-snug' },
          ann.title,
        ),
        // body
        h(
          'p',
          {
            class:
              'text-sm text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-3',
          },
          ann.body,
        ),
        // footer
        h(
          'div',
          {
            class:
              'flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700',
          },
          [
            h('div', { class: 'flex items-center gap-1.5' }, [
              h('div', { class: `size-1.5 rounded-full ${cat.dot}` }),
              h(
                'span',
                { class: 'text-xs text-gray-400 dark:text-gray-500' },
                timeAgo,
              ),
            ]),
            h(
              'span',
              { class: 'text-xs text-gray-300 dark:text-gray-600' },
              new Date(ann.createdAt).toLocaleDateString('en-GB', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              }),
            ),
          ],
        ),
      ],
    )
  },
}
</script>
