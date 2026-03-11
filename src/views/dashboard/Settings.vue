<template>
  <div
    class="flex flex-col gap-6 px-4 md:px-6 py-6 bg-white dark:bg-gray-900 min-h-full"
  >
    <!-- Page header -->
    <div>
      <h1 class="text-lg md:text-xl font-bold text-gray-900 dark:text-white">
        Settings
      </h1>
      <p class="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
        Manage your account preferences and configurations
      </p>
    </div>

    <!-- Tabs -->
    <div
      class="flex gap-1 items-center justify-between shadow-md bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-full p-1.5 w-full overflow-x-auto"
    >
      <button
        v-for="tab in tabs"
        :key="tab.id"
        @click="activeTab = tab.id"
        :class="[
          'flex items-center justify-center w-full gap-2 px-4 py-2.5 rounded-full text-center transition-all cursor-pointer whitespace-nowrap',
          activeTab === tab.id
            ? 'bg-purple-600 text-white'
            : 'text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700',
        ]"
      >
        <img
          :src="tab.icon"
          :class="[
            'size-5 shrink-0',
            activeTab === tab.id && 'filter-white',
            activeTab !== tab.id && 'filter-gray-500 dark:filter-gray-400',
          ]"
        />
        <div
          :class="[
            'text-lg font-normal',
            activeTab === tab.id && 'font-medium',
          ]"
        >
          {{ tab.label }}
        </div>
      </button>
    </div>

    <!-- ── PROFILE TAB ── -->
    <div v-if="activeTab === 'profile'" class="flex flex-col gap-4">
      <div
        class="bg-white dark:bg-gray-800 rounded-3xl border border-gray-200 dark:border-gray-700 p-6"
      >
        <div class="flex items-center justify-between mb-6">
          <div>
            <h2 class="font-semibold text-gray-900 dark:text-white">
              Profile Information
            </h2>
            <p class="text-xs text-gray-400 dark:text-gray-500">
              Update your personal details
            </p>
          </div>
          <button
            v-if="!editingProfile"
            @click="editingProfile = true"
            class="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-500 dark:text-blue-400 text-sm font-medium rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors cursor-pointer"
          >
            <svg
              class="size-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
              />
              <path
                d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
              />
            </svg>
            Edit
          </button>
          <div v-else class="flex gap-2">
            <button
              @click="cancelProfile"
              class="px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 text-gray-600 dark:text-gray-300 text-sm font-medium rounded-full hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              @click="saveProfile"
              class="px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-full hover:bg-purple-700 transition-colors cursor-pointer"
            >
              Save Changes
            </button>
          </div>
        </div>

        <!-- Avatar -->
        <div class="flex items-center gap-5 mb-8">
          <div class="relative">
            <div
              class="size-20 rounded-full overflow-hidden bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center"
            >
              <img
                v-if="profile.avatarUrl"
                :src="profile.avatarUrl"
                class="size-full object-cover"
              />
              <span
                v-else
                class="text-2xl font-bold text-purple-600 dark:text-purple-400"
                >{{
                  initials(profile.firstName + ' ' + profile.lastName)
                }}</span
              >
            </div>
            <button
              v-if="editingProfile"
              class="absolute -bottom-1 right-0 size-8 bg-purple-600 rounded-full flex items-center justify-center shadow cursor-pointer hover:bg-purple-700 transition-colors border-[1.5px] border-white dark:border-gray-800"
            >
              <img :src="icons.camera" class="size-4 filter-white" />
            </button>
          </div>

          <div>
            <p class="font-semibold text-gray-800 dark:text-gray-200">
              {{ profile.firstName }} {{ profile.lastName }}
            </p>
            <p class="text-sm text-gray-400 dark:text-gray-500">
              {{ profile.email }}
            </p>
            <p
              class="text-xs text-purple-500 dark:text-purple-400 mt-1 cursor-pointer hover:underline"
              v-if="editingProfile"
            >
              Upload new photo
            </p>
          </div>
        </div>

        <!-- Fields -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field
            label="First Name"
            v-model="profileDraft.firstName"
            :editing="editingProfile"
          />
          <Field
            label="Last Name"
            v-model="profileDraft.lastName"
            :editing="editingProfile"
          />
          <Field
            label="Email"
            v-model="profileDraft.email"
            :editing="editingProfile"
            type="email"
          />
          <Field
            label="Phone"
            v-model="profileDraft.phone"
            :editing="editingProfile"
            type="tel"
          />
          <Field
            label="Job Title"
            v-model="profileDraft.jobTitle"
            :editing="editingProfile"
            class="sm:col-span-2"
          />
          <Field
            label="Bio"
            v-model="profileDraft.bio"
            :editing="editingProfile"
            type="textarea"
            class="sm:col-span-2"
          />
        </div>
      </div>
    </div>

    <!-- ── SECURITY TAB ── -->
    <div v-if="activeTab === 'security'" class="flex flex-col gap-4">
      <!-- Change password -->
      <div
        class="bg-white dark:bg-gray-800 rounded-2xl border-[1.5px] border-gray-100 dark:border-gray-700 p-6"
      >
        <div class="flex items-center justify-between mb-6">
          <div>
            <h2 class="font-semibold text-gray-900 dark:text-white">
              Change Password
            </h2>
            <p class="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
              Use a strong password you don't use elsewhere
            </p>
          </div>
          <button
            v-if="!editingPassword"
            @click="editingPassword = true"
            class="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-500 dark:text-blue-400 text-sm font-medium rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors cursor-pointer"
          >
            <svg
              class="size-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
              />
              <path
                d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
              />
            </svg>
            Edit
          </button>
          <div v-else class="flex gap-2">
            <button
              class="px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 text-gray-600 dark:text-gray-300 text-sm font-medium rounded-full hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              @click="savePassword"
              class="px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-full hover:bg-purple-700 transition-colors cursor-pointer"
            >
              Update Password
            </button>
          </div>
        </div>

        <div
          v-if="!editingPassword"
          class="flex items-center gap-3 text-sm text-gray-400 dark:text-gray-500"
        >
          <svg
            class="size-5 text-gray-300 dark:text-gray-600"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          Password last changed 30 days ago
        </div>

        <div v-else class="flex flex-col gap-4">
          <PasswordField label="Current Password" v-model="pwForm.current" />
          <PasswordField
            label="New Password"
            v-model="pwForm.next"
            :showStrength="true"
          />
          <PasswordField label="Confirm Password" v-model="pwForm.confirm" />
          <div
            v-if="
              pwForm.next && pwForm.confirm && pwForm.next !== pwForm.confirm
            "
            class="text-xs text-rose-500 flex items-center gap-1.5"
          >
            <svg
              class="size-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
            Passwords do not match
          </div>
        </div>
      </div>

      <!-- 2FA -->
      <div
        class="bg-white dark:bg-gray-800 rounded-2xl border-[1.5px] border-gray-100 dark:border-gray-700 p-6"
      >
        <div class="flex items-center justify-between">
          <div>
            <h2 class="font-semibold text-gray-900 dark:text-white">
              Two-Factor Authentication
            </h2>
            <p class="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
              Add an extra layer of security to your account
            </p>
          </div>
          <Toggle v-model="security.twoFactor" />
        </div>
        <div
          v-if="security.twoFactor"
          class="mt-4 p-4 bg-emerald-50 dark:bg-emerald-900/30 rounded-2xl text-xs text-emerald-700 dark:text-emerald-400 flex items-center gap-2"
        >
          <svg
            class="size-4 text-emerald-500 dark:text-emerald-400 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path d="M9 11l3 3L22 4" />
            <path
              d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"
            />
          </svg>
          Two-factor authentication is enabled. You'll be asked for a code each
          time you log in.
        </div>
      </div>

      <!-- Sessions -->
      <div
        class="bg-white dark:bg-gray-800 rounded-2xl border-[1.5px] border-gray-100 dark:border-gray-700 p-6"
      >
        <h2 class="font-semibold text-gray-900 dark:text-white mb-1">
          Active Sessions
        </h2>
        <p class="text-xs text-gray-400 dark:text-gray-500 mb-5">
          Devices currently logged into your account
        </p>
        <div class="flex flex-col gap-3">
          <div
            v-for="session in sessions"
            :key="session.device"
            class="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-2xl"
          >
            <div class="flex items-center gap-3">
              <div
                class="size-9 bg-white dark:bg-gray-700 rounded-xl border border-gray-100 dark:border-gray-600 flex items-center justify-center"
              >
                <svg
                  class="size-4 text-gray-400 dark:text-gray-500"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <rect
                    v-if="session.type === 'desktop'"
                    x="2"
                    y="3"
                    width="20"
                    height="14"
                    rx="2"
                  />
                  <line
                    v-if="session.type === 'desktop'"
                    x1="8"
                    y1="21"
                    x2="16"
                    y2="21"
                  />
                  <line
                    v-if="session.type === 'desktop'"
                    x1="12"
                    y1="17"
                    x2="12"
                    y2="21"
                  />
                  <rect
                    v-if="session.type === 'mobile'"
                    x="5"
                    y="2"
                    width="14"
                    height="20"
                    rx="2"
                    ry="2"
                  />
                  <line
                    v-if="session.type === 'mobile'"
                    x1="12"
                    y1="18"
                    x2="12.01"
                    y2="18"
                  />
                </svg>
              </div>
              <div>
                <p class="text-sm font-medium text-gray-800 dark:text-gray-200">
                  {{ session.device }}
                </p>
                <p class="text-xs text-gray-400 dark:text-gray-500">
                  {{ session.location }} · {{ session.time }}
                </p>
              </div>
            </div>
            <span
              v-if="session.current"
              class="text-xs bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 font-medium px-2.5 py-1 rounded-full"
              >Current</span
            >
            <button
              v-else
              class="text-xs text-rose-400 hover:underline cursor-pointer"
            >
              Revoke
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- ── NOTIFICATIONS TAB ── -->
    <div v-if="activeTab === 'notifications'" class="flex flex-col gap-4">
      <div
        class="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm p-6"
      >
        <div class="flex items-center justify-between mb-6">
          <div>
            <h2 class="font-semibold text-gray-900 dark:text-white">
              Notification Preferences
            </h2>
            <p class="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
              Choose what you want to be notified about
            </p>
          </div>
          <div class="flex gap-2">
            <button
              v-if="!editingNotifs"
              @click="editingNotifs = true"
              class="flex items-center gap-2 px-4 py-2 bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-sm font-medium rounded-full hover:bg-purple-100 dark:hover:bg-purple-900/50 transition-colors cursor-pointer"
            >
              <svg
                class="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
                />
                <path
                  d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
                />
              </svg>
              Edit
            </button>
            <template v-else>
              <button
                @click="editingNotifs = false"
                class="px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 text-gray-600 dark:text-gray-300 text-sm font-medium rounded-full hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                @click="editingNotifs = false"
                class="px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-full hover:bg-purple-700 transition-colors cursor-pointer"
              >
                Save Changes
              </button>
            </template>
          </div>
        </div>

        <!-- Channel toggles -->
        <div class="mb-6">
          <p
            class="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3"
          >
            Channels
          </p>
          <div class="flex flex-col gap-3">
            <div
              v-for="ch in notifChannels"
              :key="ch.key"
              class="flex items-center justify-between py-2"
            >
              <div>
                <p class="text-sm font-medium text-gray-800 dark:text-gray-200">
                  {{ ch.label }}
                </p>
                <p class="text-xs text-gray-400 dark:text-gray-500">
                  {{ ch.desc }}
                </p>
              </div>
              <Toggle v-model="notifs[ch.key]" :disabled="!editingNotifs" />
            </div>
          </div>
        </div>

        <div class="border-t border-gray-100 dark:border-gray-700 pt-5">
          <p
            class="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3"
          >
            Events
          </p>
          <div class="flex flex-col gap-3">
            <div
              v-for="ev in notifEvents"
              :key="ev.key"
              class="flex items-center justify-between py-2"
            >
              <div>
                <p class="text-sm font-medium text-gray-800 dark:text-gray-200">
                  {{ ev.label }}
                </p>
                <p class="text-xs text-gray-400 dark:text-gray-500">
                  {{ ev.desc }}
                </p>
              </div>
              <Toggle v-model="notifs[ev.key]" :disabled="!editingNotifs" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ── APPEARANCE TAB ── -->
    <div v-if="activeTab === 'appearance'" class="flex flex-col gap-4">
      <!-- Theme -->
      <div
        class="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm p-6"
      >
        <h2 class="font-semibold text-gray-900 dark:text-white mb-1">Theme</h2>
        <p class="text-xs text-gray-400 dark:text-gray-500 mb-5">
          Choose how mrkbook looks on your device
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            v-for="t in themes"
            :key="t.value"
            @click="appearance.theme = t.value"
            :class="[
              'flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all cursor-pointer',
              appearance.theme === t.value
                ? 'border-purple-400 bg-purple-50 dark:bg-purple-900/20'
                : 'border-gray-100 dark:border-gray-700 hover:border-gray-200 dark:hover:border-gray-600 bg-transparent',
            ]"
          >
            <!-- Theme preview -->
            <div
              :class="[
                'w-full h-16 rounded-xl overflow-hidden flex',
                t.previewBg,
              ]"
            >
              <div :class="['w-8 h-full', t.sidebarBg]"></div>
              <div class="flex-1 flex flex-col gap-1 p-2">
                <div :class="['h-2 w-3/4 rounded', t.barBg]"></div>
                <div
                  :class="['h-2 w-1/2 rounded', t.barBg, 'opacity-60']"
                ></div>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <div
                :class="[
                  'size-4 rounded-full border-2 flex items-center justify-center',
                  appearance.theme === t.value
                    ? 'border-purple-500'
                    : 'border-gray-200 dark:border-gray-600',
                ]"
              >
                <div
                  v-if="appearance.theme === t.value"
                  class="size-2 rounded-full bg-purple-500"
                ></div>
              </div>
              <span
                class="text-sm font-medium text-gray-700 dark:text-gray-300"
                >{{ t.label }}</span
              >
            </div>
          </button>
        </div>
      </div>

      <!-- Language -->
      <div
        class="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm p-6"
      >
        <h2 class="font-semibold text-gray-900 dark:text-white mb-1">
          Language & Region
        </h2>
        <p class="text-xs text-gray-400 dark:text-gray-500 mb-5">
          Set your preferred language and date format
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div class="flex flex-col gap-1.5">
            <label class="text-xs font-medium text-gray-600 dark:text-gray-400"
              >Language</label
            >
            <select
              v-model="appearance.language"
              class="px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-full text-sm text-gray-700 dark:text-gray-300 outline-none focus:border-purple-300 dark:focus:border-purple-500 cursor-pointer"
            >
              <option value="en">English</option>
              <option value="ur">اردو (Urdu)</option>
              <option value="ar">العربية (Arabic)</option>
              <option value="fr">Français (French)</option>
            </select>
          </div>
          <div class="flex flex-col gap-1.5">
            <label class="text-xs font-medium text-gray-600 dark:text-gray-400"
              >Date Format</label
            >
            <select
              v-model="appearance.dateFormat"
              class="px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-full text-sm text-gray-700 dark:text-gray-300 outline-none focus:border-purple-300 dark:focus:border-purple-500 cursor-pointer"
            >
              <option value="dd/mm/yyyy">DD/MM/YYYY</option>
              <option value="mm/dd/yyyy">MM/DD/YYYY</option>
              <option value="yyyy-mm-dd">YYYY-MM-DD</option>
            </select>
          </div>
          <div class="flex flex-col gap-1.5">
            <label class="text-xs font-medium text-gray-600 dark:text-gray-400"
              >Week Starts On</label
            >
            <select
              v-model="appearance.weekStart"
              class="px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-full text-sm text-gray-700 dark:text-gray-300 outline-none focus:border-purple-300 dark:focus:border-purple-500 cursor-pointer"
            >
              <option value="monday">Monday</option>
              <option value="sunday">Sunday</option>
              <option value="saturday">Saturday</option>
            </select>
          </div>
          <div class="flex flex-col gap-1.5">
            <label class="text-xs font-medium text-gray-600 dark:text-gray-400"
              >Time Format</label
            >
            <select
              v-model="appearance.timeFormat"
              class="px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-full text-sm text-gray-700 dark:text-gray-300 outline-none focus:border-purple-300 dark:focus:border-purple-500 cursor-pointer"
            >
              <option value="12">12-hour (AM/PM)</option>
              <option value="24">24-hour</option>
            </select>
          </div>
        </div>
        <button
          @click="saveAppearance"
          class="mt-5 px-6 py-2.5 bg-purple-600 text-white text-sm font-medium rounded-full hover:bg-purple-700 transition-colors cursor-pointer"
        >
          Save Preferences
        </button>
      </div>

      <!-- Accent color -->
      <div
        class="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm p-6"
      >
        <h2 class="font-semibold text-gray-900 dark:text-white mb-1">
          Accent Color
        </h2>
        <p class="text-xs text-gray-400 dark:text-gray-500 mb-5">
          Personalize the sidebar and highlight color
        </p>
        <div class="flex items-center gap-3 flex-wrap">
          <button
            v-for="ac in accentColors"
            :key="ac.value"
            @click="appearance.accent = ac.value"
            :class="[
              'size-9 rounded-full border-4 transition-all cursor-pointer',
              ac.bg,
              appearance.accent === ac.value
                ? 'border-gray-400 dark:border-gray-500 scale-110'
                : 'border-transparent hover:scale-105',
            ]"
            :title="ac.label"
          ></button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import icons from '@/constants/icons'
import { ref, computed, h } from 'vue'

// ── icon factory ──
const mkIcon = (paths) => ({
  render: () =>
    h(
      'svg',
      {
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': '2',
      },
      paths.map(([tag, attrs]) => h(tag, attrs)),
    ),
})

const tabs = [
  { id: 'profile', label: 'Profile', icon: icons.user },
  { id: 'security', label: 'Security', icon: icons.settings },
  { id: 'notifications', label: 'Notifications', icon: icons.notificationBell },
  { id: 'appearance', label: 'Appearance', icon: icons.theme },
]

const activeTab = ref('profile')

// ── helpers ──
const initials = (name) =>
  name
    .trim()
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

// ── inline Field component ──
const Field = {
  props: ['label', 'modelValue', 'editing', 'type', 'class'],
  emits: ['update:modelValue'],
  render() {
    const { label, modelValue, editing, type = 'text' } = this
    const base =
      'w-full px-4 py-2.5 text-sm rounded-xl outline-none transition-colors border-[1.5px]'
    const activeClass = `${base} border-gray-100 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:border-purple-300 dark:focus:border-purple-500 focus:bg-white dark:focus:bg-gray-700`
    const readClass = `${base} border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300`
    const el =
      type === 'textarea'
        ? h('textarea', {
            rows: 3,
            value: modelValue,
            disabled: !editing,
            onInput: (e) => this.$emit('update:modelValue', e.target.value),
            class: (editing ? activeClass : readClass) + ' resize-none',
          })
        : h('input', {
            type,
            value: modelValue,
            disabled: !editing,
            onInput: (e) => this.$emit('update:modelValue', e.target.value),
            class: editing ? activeClass : readClass,
          })
    return h('div', { class: `flex flex-col gap-1.5 ${this.class || ''}` }, [
      h(
        'label',
        { class: 'text-xs font-medium text-gray-500 dark:text-gray-400' },
        label,
      ),
      el,
    ])
  },
}

// ── PasswordField ──
const PasswordField = {
  props: ['label', 'modelValue', 'showStrength'],
  emits: ['update:modelValue'],
  setup(props) {
    const show = ref(false)
    const strength = computed(() => {
      const v = props.modelValue || ''
      let s = 0
      if (v.length >= 8) s++
      if (/[A-Z]/.test(v)) s++
      if (/[0-9]/.test(v)) s++
      if (/[^A-Za-z0-9]/.test(v)) s++
      return s
    })
    const strengthLabel = computed(
      () => ['', 'Weak', 'Fair', 'Good', 'Strong'][strength.value],
    )
    const strengthColor = computed(
      () =>
        ['', 'bg-rose-400', 'bg-amber-400', 'bg-blue-400', 'bg-emerald-400'][
          strength.value
        ],
    )
    const strengthText = computed(
      () =>
        [
          '',
          'text-rose-500',
          'text-amber-500',
          'text-blue-500',
          'text-emerald-500',
        ][strength.value],
    )
    return { show, strength, strengthLabel, strengthColor, strengthText }
  },
  render() {
    const {
      label,
      modelValue,
      showStrength,
      show,
      strength,
      strengthLabel,
      strengthColor,
      strengthText,
    } = this
    return h('div', { class: 'flex flex-col gap-1.5' }, [
      h(
        'label',
        { class: 'text-xs font-medium text-gray-500 dark:text-gray-400' },
        label,
      ),
      h('div', { class: 'relative' }, [
        h('input', {
          type: show ? 'text' : 'password',
          value: modelValue,
          onInput: (e) => this.$emit('update:modelValue', e.target.value),
          class:
            'min-w-100 max-w-120 px-4 pr-11 py-2.5 text-sm rounded-xl bg-gray-50 dark:bg-gray-700 border-[1.5px] border-gray-100 dark:border-gray-600 text-gray-800 dark:text-gray-200 outline-none focus:border-purple-400 dark:focus:border-purple-500 focus:bg-white dark:focus:bg-gray-700 transition-colors',
        }),
        h(
          'button',
          {
            type: 'button',
            onClick: () => {
              this.show = !show
            },
            class:
              'absolute right-3 top-1/2 -translate-y-1/2 size-8 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 cursor-pointer',
          },
          [
            h(
              'svg',
              {
                viewBox: '0 0 24 24',
                fill: 'none',
                stroke: 'currentColor',
                'stroke-width': '2',
                class: 'size-4',
              },
              show
                ? [
                    h('path', {
                      d: 'M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94',
                    }),
                    h('path', {
                      d: 'M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19',
                    }),
                    h('line', { x1: '1', y1: '1', x2: '23', y2: '23' }),
                  ]
                : [
                    h('path', {
                      d: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8',
                    }),
                    h('circle', { cx: '12', cy: '12', r: '3' }),
                  ],
            ),
          ],
        ),
      ]),
      showStrength && modelValue
        ? h('div', { class: 'flex items-center gap-2 mt-1' }, [
            h(
              'div',
              { class: 'flex gap-1 flex-1' },
              [1, 2, 3, 4].map((i) =>
                h('div', {
                  class: `h-1 flex-1 rounded-full transition-all ${i <= strength ? strengthColor : 'bg-gray-100 dark:bg-gray-700'}`,
                }),
              ),
            ),
            h(
              'span',
              { class: `text-xs font-medium ${strengthText}` },
              strengthLabel,
            ),
          ])
        : null,
    ])
  },
}

// ── Toggle component ──
const Toggle = {
  props: ['modelValue', 'disabled'],
  emits: ['update:modelValue'],
  render() {
    const { modelValue, disabled } = this
    return h(
      'button',
      {
        type: 'button',
        disabled,
        onClick: () => {
          if (!disabled) this.$emit('update:modelValue', !modelValue)
        },
        class: `relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'} ${modelValue ? 'bg-purple-500' : 'bg-gray-200 dark:bg-gray-600'}`,
      },
      [
        h('span', {
          class: `inline-block size-4 rounded-full bg-white shadow transition-transform ${modelValue ? 'translate-x-6' : 'translate-x-1'}`,
        }),
      ],
    )
  },
}

// ── Profile ──
const editingProfile = ref(false)
const profile = ref({
  firstName: 'Ali',
  lastName: 'Hassan',
  email: 'ali@school.edu',
  phone: '+92 300 1234567',
  jobTitle: 'Class Teacher — Grade 5',
  bio: 'Passionate educator with 7 years of experience teaching primary school.',
  avatarUrl: null,
})
const profileDraft = ref({ ...profile.value })
const saveProfile = () => {
  Object.assign(profile.value, profileDraft.value)
  editingProfile.value = false
}
const cancelProfile = () => {
  profileDraft.value = { ...profile.value }
  editingProfile.value = false
}

// ── Security ──
const editingPassword = ref(false)
const pwForm = ref({ current: '', next: '', confirm: '' })
const savePassword = () => {
  editingPassword.value = false
  pwForm.value = { current: '', next: '', confirm: '' }
}
const security = ref({ twoFactor: false })
const sessions = [
  {
    device: 'Chrome on Windows',
    type: 'desktop',
    location: 'Lahore, PK',
    time: 'Active now',
    current: true,
  },
  {
    device: 'Safari on iPhone',
    type: 'mobile',
    location: 'Lahore, PK',
    time: '2 hours ago',
    current: false,
  },
]

// ── Notifications ──
const editingNotifs = ref(false)
const notifs = ref({
  email: true,
  push: true,
  sms: false,
  newStudent: true,
  attendance: true,
  announcements: true,
  taskDue: false,
  reports: true,
})
const notifChannels = [
  {
    key: 'email',
    label: 'Email Notifications',
    desc: 'Receive updates via email',
  },
  {
    key: 'push',
    label: 'Push Notifications',
    desc: 'Browser and app push alerts',
  },
  {
    key: 'sms',
    label: 'SMS Notifications',
    desc: 'Text messages for urgent alerts',
  },
]
const notifEvents = [
  {
    key: 'newStudent',
    label: 'New Student Added',
    desc: 'When a student is enrolled or removed',
  },
  {
    key: 'attendance',
    label: 'Attendance Reminders',
    desc: 'Daily reminder to mark attendance',
  },
  {
    key: 'announcements',
    label: 'New Announcements',
    desc: 'When a new announcement is posted',
  },
  {
    key: 'taskDue',
    label: 'Assignment Due Soon',
    desc: 'Reminder 24h before assignment deadline',
  },
  {
    key: 'reports',
    label: 'Monthly Reports',
    desc: 'Summary report at the end of each month',
  },
]

// ── Appearance ──
const appearance = ref({
  theme: 'light',
  language: 'en',
  dateFormat: 'dd/mm/yyyy',
  weekStart: 'monday',
  timeFormat: '12',
  accent: 'purple',
})
const themes = [
  {
    value: 'light',
    label: 'Light',
    previewBg: 'bg-gray-100',
    sidebarBg: 'bg-gray-50',
    barBg: 'bg-gray-300',
  },
  {
    value: 'dark',
    label: 'Dark',
    previewBg: 'bg-gray-800',
    sidebarBg: 'bg-gray-950',
    barBg: 'bg-gray-500',
  },
  {
    value: 'system',
    label: 'System',
    previewBg: 'bg-gradient-to-r from-white to-gray-800',
    sidebarBg: 'bg-gray-400',
    barBg: 'bg-gray-400',
  },
]
const accentColors = [
  { value: 'purple', label: 'purple', bg: 'bg-purple-500' },
  { value: 'violet', label: 'Violet', bg: 'bg-violet-500' },
  { value: 'blue', label: 'Blue', bg: 'bg-blue-500' },
  { value: 'emerald', label: 'Emerald', bg: 'bg-emerald-500' },
  { value: 'amber', label: 'Amber', bg: 'bg-amber-400' },
  { value: 'rose', label: 'Rose', bg: 'bg-rose-500' },
]
const saveAppearance = () => alert('Appearance preferences saved!')
</script>
