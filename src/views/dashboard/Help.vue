<template>
  <div
    class="flex flex-col gap-8 px-4 md:px-6 py-6 bg-white dark:bg-gray-900 min-h-full"
  >
    <Header title="Help Center" />
    <!-- Hero search banner -->
    <div
      :style="{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.8)), url(${images.helpBg})`,
      }"
      class="rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm px-6 py-10 flex flex-col items-center text-center gap-4 bg-cover bg-center h-80 justify-center"
    >
      <div>
        <h1 class="text-2xl md:text-3xl font-bold text-white mb-1">
          How can we help you?
        </h1>
        <p class="text-sm text-gray-300">
          Search our knowledge base or browse topics below
        </p>
      </div>
      <div class="relative w-full max-w-lg">
        <img
          :src="icons.search"
          class="size-5 filter-gray-500 absolute left-3 top-3.5"
        />
        <input
          v-model="searchTerm"
          type="search"
          placeholder="Search help topics, e.g. 'mark attendance'..."
          class="w-full pl-12 pr-4 py-3.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-sm text-gray-700 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-500 outline-none focus:border-purple-300 dark:focus:border-purple-500 shadow-sm transition-colors"
        />
      </div>
      <p v-if="searchTerm" class="text-sm text-gray-50">
        {{ searchResults.length }} result{{
          searchResults.length !== 1 ? 's' : ''
        }}
        for "{{ searchTerm }}"
      </p>
    </div>

    <!-- Main two-column layout -->
    <div class="flex flex-col lg:flex-row gap-6 items-start">
      <!-- Left: FAQ + Videos + Contact form -->
      <div class="flex-1 min-w-0 flex flex-col gap-5">
        <!-- Search results -->
        <div v-if="searchTerm">
          <div
            v-if="searchResults.length > 0"
            class="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden"
          >
            <div
              class="px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex items-center gap-2"
            >
              <img
                :src="icons.search"
                class="size-6 filter-gray-500 dark:filter-gray-400"
              />
              <h2 class="font-semibold text-gray-900 dark:text-white">
                Search Results
              </h2>
            </div>
            <div class="divide-y divide-gray-50 dark:divide-gray-700">
              <FaqItem
                v-for="item in searchResults"
                :key="item.q"
                :item="item"
              />
            </div>
          </div>
          <div
            v-else
            class="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm px-6 py-14 flex flex-col items-center gap-2 text-center"
          >
            <svg
              class="size-10 text-gray-200 dark:text-gray-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <p class="text-sm font-medium text-gray-400 dark:text-gray-500">
              No results for "{{ searchTerm }}"
            </p>
            <p class="text-xs text-gray-300 dark:text-gray-600">
              Try different keywords or browse topics below
            </p>
          </div>
        </div>

        <!-- FAQ sections -->
        <template v-if="!searchTerm">
          <div
            v-for="section in faqSections"
            :key="section.id"
            :id="section.id"
            class="bg-white dark:bg-gray-800 rounded-3xl custom-border dark:border dark:border-gray-700 shadow-xs overflow-hidden"
          >
            <div
              class="flex items-center gap-3 px-6 py-5 border-b border-gray-100 dark:border-gray-700"
            >
              <div
                :class="[
                  'size-9 rounded-xl flex items-center justify-center shrink-0',
                  section.iconBg,
                ]"
              >
                <component
                  :is="section.icon"
                  :class="['size-5', section.iconColor]"
                />
              </div>
              <div>
                <h2 class="font-semibold text-gray-900 dark:text-white">
                  {{ section.title }}
                </h2>
                <p class="text-xs text-gray-400 dark:text-gray-500">
                  {{ section.items.length }} articles
                </p>
              </div>
            </div>
            <div class="divide-y divide-gray-50 dark:divide-gray-700">
              <FaqItem
                v-for="item in section.items"
                :key="item.q"
                :item="item"
              />
            </div>
          </div>
        </template>

        <!-- Video tutorials -->
        <div
          id="tutorials"
          class="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden"
        >
          <div
            class="flex items-center gap-3 px-6 py-5 border-b border-gray-100 dark:border-gray-700"
          >
            <div
              class="size-9 bg-rose-50 dark:bg-rose-900/30 rounded-xl flex items-center justify-center shrink-0"
            >
              <svg
                class="size-5 text-rose-500 dark:text-rose-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <polygon points="23 7 16 12 23 17 23 7" />
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
              </svg>
            </div>
            <div>
              <h2 class="font-semibold text-gray-900 dark:text-white">
                Video Tutorials
              </h2>
              <p class="text-xs text-gray-400 dark:text-gray-500">
                Step-by-step walkthroughs
              </p>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5">
            <div
              v-for="vid in videos"
              :key="vid.title"
              class="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-2xl hover:bg-purple-50 dark:hover:bg-purple-900/20 border border-transparent hover:border-purple-100 dark:hover:border-purple-800 transition-colors cursor-pointer group"
            >
              <div
                :class="[
                  'size-10 rounded-xl flex items-center justify-center shrink-0',
                  vid.bg,
                ]"
              >
                <svg
                  class="size-5 text-white"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              </div>
              <div class="min-w-0">
                <p
                  class="text-sm font-medium text-gray-800 dark:text-gray-200 truncate group-hover:text-purple-700 dark:group-hover:text-purple-400 transition-colors"
                >
                  {{ vid.title }}
                </p>
                <p class="text-xs text-gray-400 dark:text-gray-500">
                  {{ vid.duration }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Contact support — split layout: info panel left, form right -->
        <div
          id="contact"
          class="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden"
        >
          <div class="flex flex-col md:flex-row">
            <!-- Left: info panel — gradient is self-contained, no dark changes needed -->
            <div
              class="md:w-2/5 bg-[radial-gradient(ellipse_at_top_left,#7c3aed_0%,#9333ea_40%,#4f46e5_100%)] p-7 flex flex-col justify-between rounded-t-3xl md:rounded-tr-none md:rounded-l-3xl"
            >
              <div>
                <div
                  class="size-10 bg-white/20 rounded-2xl flex items-center justify-center mb-5"
                >
                  <svg
                    class="size-5 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path
                      d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                    />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <h3 class="text-lg font-bold text-white mb-2">
                  Contact Support
                </h3>
                <p class="text-sm text-purple-200 leading-relaxed">
                  Can't find what you need? Our team is here to help. We
                  typically respond within a few hours.
                </p>
              </div>

              <!-- Contact details -->
              <div class="flex flex-col gap-4 mt-8">
                <div class="flex items-center gap-3">
                  <div
                    class="size-8 bg-white/15 rounded-full flex items-center justify-center shrink-0"
                  >
                    <svg
                      class="size-4 text-white"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <path
                        d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                      />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <p class="text-xs text-purple-300">Email us</p>
                    <p class="text-sm text-white font-medium">
                      support@markbook.app
                    </p>
                  </div>
                </div>
                <div class="flex items-center gap-3">
                  <div
                    class="size-8 bg-white/15 rounded-full flex items-center justify-center shrink-0"
                  >
                    <svg
                      class="size-4 text-white"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div>
                    <p class="text-xs text-purple-300">Support hours</p>
                    <p class="text-sm text-white font-medium">
                      Mon–Fri, 9am–5pm PKT
                    </p>
                  </div>
                </div>
                <div class="flex items-center gap-3">
                  <div
                    class="size-8 bg-white/15 rounded-full flex items-center justify-center shrink-0"
                  >
                    <svg
                      class="size-4 text-white"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <path
                        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.82a16 16 0 0 0 6.29 6.29l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p class="text-xs text-purple-300">Avg. response time</p>
                    <p class="text-sm text-white font-medium">Under 4 hours</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right: form -->
            <div class="flex-1 p-7">
              <h3 class="font-semibold text-gray-900 dark:text-white mb-1">
                Send a message
              </h3>
              <p class="text-xs text-gray-400 dark:text-gray-500 mb-5">
                Fill in the form and we'll get back to you shortly.
              </p>

              <form class="flex flex-col gap-4" @submit.prevent="submitSupport">
                <div class="flex flex-col gap-1.5">
                  <label
                    class="text-xs font-medium text-gray-600 dark:text-gray-400"
                    >Subject</label
                  >
                  <input
                    v-model="supportForm.subject"
                    type="text"
                    placeholder="Brief description..."
                    required
                    class="px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border-[1.5px] border-gray-200 dark:border-gray-600 rounded-2xl text-sm text-gray-800 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-500 outline-none focus:border-purple-300 dark:focus:border-purple-500 focus:bg-white dark:focus:bg-gray-700 transition-colors"
                  />
                </div>
                <div class="flex flex-col gap-1.5">
                  <label
                    class="text-xs font-medium text-gray-600 dark:text-gray-400"
                    >Message</label
                  >
                  <textarea
                    v-model="supportForm.message"
                    rows="6"
                    placeholder="Describe your issue in detail..."
                    required
                    class="px-4 py-3 bg-gray-50 dark:bg-gray-700 border-[1.5px] border-gray-200 dark:border-gray-600 rounded-2xl text-sm text-gray-800 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-500 outline-none focus:border-purple-300 dark:focus:border-purple-500 focus:bg-white dark:focus:bg-gray-700 transition-colors resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  class="w-full py-2.5 bg-purple-600 text-white text-sm font-medium rounded-full hover:bg-purple-700 transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>

              <div
                v-if="supportSent"
                class="mt-3 flex items-center gap-2 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-xs px-4 py-2.5 rounded-full"
              >
                <svg
                  class="size-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                >
                  <path d="M9 11l3 3L22 4" />
                </svg>
                Message sent! We'll get back to you soon.
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right sidebar — sticky so it stays in view while user scrolls FAQs -->
      <div
        class="w-full lg:w-72 shrink-0 flex flex-col gap-4 lg:sticky lg:top-6"
      >
        <!-- Topic index -->
        <div
          class="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm p-5"
        >
          <h3
            class="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3"
          >
            Browse Topics
          </h3>
          <ul class="flex flex-col gap-0.5">
            <li v-for="section in faqSections" :key="section.id">
              <button
                @click="scrollTo(section.id)"
                class="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-gray-600 dark:text-gray-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-700 dark:hover:text-purple-400 transition-colors cursor-pointer text-left"
              >
                <span
                  :class="['size-2 rounded-full shrink-0', section.dot]"
                ></span>
                {{ section.title }}
              </button>
            </li>
            <li>
              <button
                @click="scrollTo('tutorials')"
                class="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-gray-600 dark:text-gray-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-700 dark:hover:text-purple-400 transition-colors cursor-pointer text-left"
              >
                <span class="size-2 rounded-full bg-rose-400 shrink-0"></span>
                Video Tutorials
              </button>
            </li>
            <li>
              <button
                @click="scrollTo('contact')"
                class="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-gray-600 dark:text-gray-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-700 dark:hover:text-purple-400 transition-colors cursor-pointer text-left"
              >
                <span class="size-2 rounded-full bg-purple-400 shrink-0"></span>
                Contact Support
              </button>
            </li>
          </ul>
        </div>

        <!-- CTA card — purple bg is self-contained, no dark changes needed -->
        <div
          class="bg-purple-500 dark:bg-purple-700 rounded-3xl p-5 text-white"
        >
          <h3 class="font-semibold mb-1">Still need help?</h3>
          <p class="text-xs text-purple-200 mb-4 leading-relaxed">
            Support is available Mon-Fri, 9am-5pm PKT.
          </p>

          <a
            href="mailto:support@markbook.app"
            class="flex items-center gap-2 dark:bg-white/15 bg-white/20 hover:bg-white/25 transition-colors rounded-full px-4 py-2.5 text-sm font-medium"
          >
            <svg
              class="size-4 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
              />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            support@markbook.app
          </a>
        </div>

        <!-- Quick stats -->
        <div
          class="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm p-5"
        >
          <h3
            class="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4"
          >
            Help Stats
          </h3>
          <div class="flex flex-col gap-3">
            <div class="flex items-center justify-between">
              <span class="text-xs text-gray-400 dark:text-gray-500"
                >Articles</span
              >
              <span
                class="text-xs font-semibold text-gray-700 dark:text-gray-300"
                >{{ totalArticles }} available</span
              >
            </div>
            <div class="h-px bg-gray-100 dark:bg-gray-700"></div>
            <div class="flex items-center justify-between">
              <span class="text-xs text-gray-400 dark:text-gray-500"
                >Video tutorials</span
              >
              <span
                class="text-xs font-semibold text-gray-700 dark:text-gray-300"
                >{{ videos.length }} videos</span
              >
            </div>
            <div class="h-px bg-gray-100 dark:bg-gray-700"></div>
            <div class="flex items-center justify-between">
              <span class="text-xs text-gray-400 dark:text-gray-500"
                >Avg. response</span
              >
              <span
                class="text-xs font-semibold text-emerald-600 dark:text-emerald-400"
                >Under 4 hrs</span
              >
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, computed, h } from 'vue'
import images from '@/constants/images'
import icons from '@/constants/icons'
import Header from '@/components/Header.vue'

// totalArticles used in the Help Stats sidebar card
const totalArticles = computed(() =>
  faqSections.reduce((sum, s) => sum + s.items.length, 0),
)

const FaqItem = {
  props: ['item'],
  setup() {
    return { open: ref(false) }
  },
  render() {
    return h('div', { class: 'px-6 py-4 group' }, [
      h(
        'button',
        {
          onClick: () => {
            this.open = !this.open
          },
          class:
            'w-full flex items-center justify-between gap-4 text-left cursor-pointer',
        },
        [
          h(
            'span',
            {
              class:
                'text-sm font-medium text-gray-800 dark:text-gray-200 group-hover:text-purple-700 dark:group-hover:text-purple-400 transition-colors',
            },
            this.item.q,
          ),
          h(
            'span',
            {
              class: `size-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${this.open ? 'bg-purple-100 dark:bg-purple-900/40' : 'bg-gray-100 dark:bg-gray-700'}`,
            },
            [
              h(
                'svg',
                {
                  viewBox: '0 0 24 24',
                  fill: 'none',
                  stroke: 'currentColor',
                  'stroke-width': '2.5',
                  class: `size-3.5 transition-transform ${this.open ? 'rotate-180 text-purple-600 dark:text-purple-400' : 'text-gray-400 dark:text-gray-500'}`,
                },
                [h('polyline', { points: '6 9 12 15 18 9' })],
              ),
            ],
          ),
        ],
      ),
      this.open
        ? h(
            'p',
            {
              class:
                'mt-3 text-sm text-gray-500 dark:text-gray-400 leading-relaxed pr-10',
            },
            this.item.a,
          )
        : null,
    ])
  },
}

const ico = (paths) => ({
  render: () =>
    h(
      'svg',
      {
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': '2',
        class: 'size-5',
      },
      paths.map(([t, a]) => h(t, a)),
    ),
})

const IconRocket = ico([
  ['path', { d: 'M12 2L2 7l10 5 10-5-10-5z' }],
  ['path', { d: 'M2 17l10 5 10-5' }],
  ['path', { d: 'M2 12l10 5 10-5' }],
])
const IconStudents = ico([
  ['path', { d: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2' }],
  ['circle', { cx: '9', cy: '7', r: '4' }],
  ['path', { d: 'M23 21v-2a4 4 0 0 0-3-3.87' }],
  ['path', { d: 'M16 3.13a4 4 0 0 1 0 7.75' }],
])
const IconCalendar = ico([
  ['rect', { x: '3', y: '4', width: '18', height: '18', rx: '2' }],
  ['line', { x1: '16', y1: '2', x2: '16', y2: '6' }],
  ['line', { x1: '8', y1: '2', x2: '8', y2: '6' }],
  ['line', { x1: '3', y1: '10', x2: '21', y2: '10' }],
])
const IconBell = ico([
  ['path', { d: 'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9' }],
  ['path', { d: 'M13.73 21a2 2 0 0 1-3.46 0' }],
])
const IconSettings = ico([
  ['circle', { cx: '12', cy: '12', r: '3' }],
  [
    'path',
    {
      d: 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z',
    },
  ],
])

const quickLinks = [
  {
    label: 'Getting Started',
    target: 'getting-started',
    icon: IconRocket,
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
  {
    label: 'Manage Students',
    target: 'students',
    icon: IconStudents,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    label: 'Attendance',
    target: 'attendance',
    icon: IconCalendar,
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
  },
  {
    label: 'Announcements',
    target: 'announcements',
    icon: IconBell,
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
  },
  {
    label: 'Account & Settings',
    target: 'settings',
    icon: IconSettings,
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
]

const faqSections = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    dot: 'bg-purple-400',
    icon: IconRocket,
    iconBg: 'bg-purple-50',
    iconColor: 'text-purple-600',
    items: [
      {
        q: 'What is markbook?',
        a: 'markbook is a classroom management platform for teachers. It helps you manage student records, track daily attendance, post announcements, and generate reports — all in one place.',
      },
      {
        q: 'How do I set up my classroom?',
        a: 'After signing in, go to the Students page and add your students using the "Add Student" button. Once your roster is ready you can start marking attendance and posting announcements straight away.',
      },
      {
        q: 'Is markbook free to use?',
        a: 'markbook is completely free for individual teachers. Premium plans are available for schools that need multi-teacher support, advanced analytics, and bulk data import.',
      },
      {
        q: 'Does markbook work on mobile?',
        a: 'Yes — markbook is fully responsive and works on all modern browsers across desktop, tablet, and mobile. A native mobile app is currently in development.',
      },
    ],
  },
  {
    id: 'students',
    title: 'Managing Students',
    dot: 'bg-blue-400',
    icon: IconStudents,
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
    items: [
      {
        q: 'How do I add a new student?',
        a: 'Go to the Students page and click "Add Student" in the top right corner. Fill in the student\'s name, email, grade, contact info, and guardian, then hit "Add Student" to save.',
      },
      {
        q: "Can I edit a student's information later?",
        a: 'Yes. Click the pencil icon on any student row to open the edit form. Update the relevant fields and click "Save Changes".',
      },
      {
        q: 'How do I export the student list?',
        a: 'Click the "Export" button on the Students page and choose CSV (great for Excel) or JSON. The file downloads instantly to your device.',
      },
      {
        q: 'What is the difference between Active and Inactive?',
        a: '"Active" means the student is currently enrolled. "Inactive" is for students who have left or transferred — they stay in the system but are excluded from daily attendance.',
      },
    ],
  },
  {
    id: 'attendance',
    title: 'Attendance & Reports',
    dot: 'bg-emerald-400',
    icon: IconCalendar,
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
    items: [
      {
        q: 'How do I mark attendance?',
        a: 'Open the Attendance page and click P (Present), A (Absent), or L (Late) next to each student. When done, hit "Save Attendance" to record the register.',
      },
      {
        q: 'Can I mark everyone present at once?',
        a: 'Yes — use the "All Present" button to mark every student in one click, then individually adjust any exceptions. "All Absent" works the same way.',
      },
      {
        q: 'What does the colour-coded calendar show?',
        a: 'Green days had 80%+ students present, amber is 60–79%, and red is below 60%. Future dates and weekends are left blank.',
      },
      {
        q: 'How is attendance percentage calculated?',
        a: 'Attendance % = (days present / total school days) x 100. Students marked Late are counted as 0.5 of a present day.',
      },
    ],
  },
  {
    id: 'announcements',
    title: 'Announcements',
    dot: 'bg-amber-400',
    icon: IconBell,
    iconBg: 'bg-amber-50',
    iconColor: 'text-amber-600',
    items: [
      {
        q: 'How do I post a new announcement?',
        a: 'Click "New Announcement", fill in the title, message, category, and target grade, then click "Post Announcement". It appears on the board immediately.',
      },
      {
        q: 'Can I target an announcement to one grade?',
        a: 'Yes. Use the "Target Grade" dropdown to pick a specific grade, or select "All Grades" to broadcast to everyone.',
      },
      {
        q: 'How do I pin an announcement?',
        a: 'Tick "Pin this announcement" when creating it, or click the star icon on any existing card. Pinned items appear at the top with a gold border.',
      },
      {
        q: 'Can I edit or delete an announcement after posting?',
        a: 'Yes. Each card has a pencil (edit) and trash (delete) button. Edits update in place; deletion is permanent after confirmation.',
      },
    ],
  },
  {
    id: 'settings',
    title: 'Account & Settings',
    dot: 'bg-purple-400',
    icon: IconSettings,
    iconBg: 'bg-purple-50',
    iconColor: 'text-purple-600',
    items: [
      {
        q: 'How do I update my profile?',
        a: 'Click your avatar in the top-right header and select "Settings". From there you can update your name, email, school name, and profile photo.',
      },
      {
        q: 'How do I change my password?',
        a: 'Go to Settings > Security and click "Change Password". You will need your current password, then choose and confirm a new one.',
      },
      {
        q: 'How do I sign out?',
        a: 'Click your profile picture in the top-right corner and select "Sign Out" at the bottom of the dropdown menu.',
      },
      {
        q: 'How do I delete my account?',
        a: 'Go to Settings > Account and click "Delete Account". This is irreversible — all students, attendance records, and announcements will be permanently removed.',
      },
    ],
  },
]

const allFaqs = faqSections.flatMap((s) => s.items)

const searchTerm = ref('')
const searchResults = computed(() => {
  const q = searchTerm.value.trim().toLowerCase()
  if (!q) return []
  return allFaqs.filter(
    (i) => i.q.toLowerCase().includes(q) || i.a.toLowerCase().includes(q),
  )
})

const videos = [
  {
    title: 'Getting started with markbook',
    duration: '3:24',
    bg: 'bg-purple-400',
  },
  { title: 'Adding & managing students', duration: '4:10', bg: 'bg-blue-400' },
  { title: 'Marking daily attendance', duration: '2:45', bg: 'bg-emerald-400' },
  { title: 'Creating announcements', duration: '2:58', bg: 'bg-amber-400' },
  {
    title: 'Reports & analytics overview',
    duration: '5:12',
    bg: 'bg-purple-400',
  },
  { title: 'Account setup & settings', duration: '3:05', bg: 'bg-rose-400' },
]

const supportForm = ref({ subject: '', message: '' })
const supportSent = ref(false)
const submitSupport = () => {
  supportSent.value = true
  supportForm.value = { subject: '', message: '' }
  setTimeout(() => {
    supportSent.value = false
  }, 4000)
}

const scrollTo = (id) => {
  searchTerm.value = ''
  setTimeout(
    () =>
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
    50,
  )
}
</script>
