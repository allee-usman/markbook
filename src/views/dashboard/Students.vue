<template>
  <div
    class="flex flex-col gap-6 px-4 md:px-6 py-6 bg-white dark:bg-gray-900 min-h-full"
  >
    <!-- Page header -->
    <Header
      :title="`Students`"
      :subtitle="`${filteredStudents.length} students enrolled`"
    />

    <!-- Search + filters -->
    <div class="flex items-center justify-between w-full gap-x-8">
      <!-- left -->
      <div class="flex flex-col sm:flex-row gap-3 w-180">
        <!-- Search -->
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
            placeholder="Search students by name or email…"
            class="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-gray-800 border-[1.5px] border-gray-200 dark:border-gray-700 rounded-full text-sm text-gray-700 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-600 outline-none focus:border-purple-300 dark:focus:border-purple-500 transition-colors"
          />
        </div>
        <!-- Grade filter -->
        <select
          v-model="gradeFilter"
          class="px-4 py-2.5 bg-white dark:bg-gray-800 border-[1.5px] border-gray-200 dark:border-gray-700 rounded-full text-sm text-gray-600 dark:text-gray-300 outline-none focus:border-purple-300 dark:focus:border-purple-500 transition-colors cursor-pointer"
        >
          <option value="all">All Grades</option>
          <option v-for="g in grades" :key="g" :value="g">Grade {{ g }}</option>
        </select>
        <!-- Status filter -->
        <select
          v-model="statusFilter"
          class="px-4 py-2.5 bg-white dark:bg-gray-800 border-[1.5px] border-gray-200 dark:border-gray-700 rounded-full text-sm text-gray-600 dark:text-gray-300 outline-none focus:border-purple-300 dark:focus:border-purple-500 transition-colors cursor-pointer"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
      <!-- right -->
      <div class="flex gap-2 flex-wrap">
        <!-- Export -->
        <div class="relative" ref="exportRef">
          <button
            @click="showExport = !showExport"
            class="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-full hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer"
          >
            <svg
              class="size-4 text-gray-400 dark:text-gray-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Export
          </button>
          <ul
            v-show="showExport"
            class="absolute right-0 top-12 w-44 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl shadow-md p-2 z-20"
          >
            <li
              @click="exportStudents('csv')"
              class="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl cursor-pointer"
            >
              Export as CSV
            </li>
            <li
              @click="exportStudents('json')"
              class="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl cursor-pointer"
            >
              Export as JSON
            </li>
          </ul>
        </div>
        <!-- Add student -->
        <button
          @click="openModal(null)"
          class="flex items-center gap-2 px-4 py-2.5 bg-purple-600 text-white text-sm font-medium rounded-full hover:bg-purple-700 transition-colors cursor-pointer"
        >
          <svg
            class="size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Student
        </button>
      </div>
    </div>

    <!-- Table card -->
    <div
      class="bg-white dark:bg-gray-800 rounded-3xl border-[1.5px] border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden"
    >
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr
              class="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-100 dark:border-gray-700"
            >
              <th
                class="text-left font-medium text-gray-400 dark:text-gray-500 px-5 py-4 w-10"
              >
                <input
                  type="checkbox"
                  class="size-4 accent-purple-500 rounded cursor-pointer"
                  @change="toggleAll"
                  :checked="allSelected"
                />
              </th>
              <th
                class="text-left font-medium text-gray-400 dark:text-gray-500 px-5 py-4"
              >
                Student
              </th>
              <th
                class="hidden sm:table-cell text-left font-medium text-gray-400 dark:text-gray-500 px-5 py-4"
              >
                Grade
              </th>
              <th
                class="hidden md:table-cell text-left font-medium text-gray-400 dark:text-gray-500 px-5 py-4"
              >
                Contact
              </th>
              <th
                class="hidden lg:table-cell text-left font-medium text-gray-400 dark:text-gray-500 px-5 py-4"
              >
                Attendance
              </th>
              <th
                class="text-left font-medium text-gray-400 dark:text-gray-500 px-5 py-4"
              >
                Status
              </th>
              <th
                class="text-left font-medium text-gray-400 dark:text-gray-500 px-5 py-4"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            <template v-for="student in paginatedStudents" :key="student.id">
              <!-- Main row -->
              <tr
                :class="[
                  'border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer',
                  expandedId === student.id
                    ? 'bg-purple-50/40 dark:bg-purple-900/20'
                    : '',
                ]"
                @click="
                  expandedId = expandedId === student.id ? null : student.id
                "
              >
                <td class="px-5 py-4">
                  <input
                    type="checkbox"
                    class="size-4 accent-purple-500 rounded cursor-pointer"
                    :value="student.id"
                    v-model="selected"
                  />
                </td>
                <!-- Name + avatar -->
                <td class="px-5 py-4">
                  <div class="flex items-center gap-3">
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
                    <div>
                      <p class="font-medium text-gray-800 dark:text-gray-200">
                        {{ student.name }}
                      </p>
                      <p class="text-xs text-gray-400 dark:text-gray-500">
                        {{ student.email }}
                      </p>
                    </div>
                  </div>
                </td>
                <!-- Grade -->
                <td class="hidden sm:table-cell px-5 py-4">
                  <span
                    class="text-xs bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 font-medium px-3 py-1 rounded-full"
                    >Grade {{ student.grade }}</span
                  >
                </td>
                <!-- Contact -->
                <td
                  class="hidden md:table-cell px-5 py-4 text-gray-500 dark:text-gray-400 text-xs"
                >
                  {{ student.phone }}
                </td>
                <!-- Attendance -->
                <td class="hidden lg:table-cell px-5 py-4">
                  <div class="flex items-center gap-2 min-w-24">
                    <div
                      class="flex-1 h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden"
                    >
                      <div
                        class="h-full rounded-full"
                        :class="
                          student.attendance >= 80
                            ? 'bg-emerald-400'
                            : student.attendance >= 60
                              ? 'bg-amber-400'
                              : 'bg-rose-400'
                        "
                        :style="{ width: student.attendance + '%' }"
                      ></div>
                    </div>
                    <span
                      class="text-xs text-gray-500 dark:text-gray-400 shrink-0"
                      >{{ student.attendance }}%</span
                    >
                  </div>
                </td>
                <!-- Status -->
                <td class="px-5 py-4">
                  <span
                    :class="[
                      'text-xs font-medium px-3 py-1 rounded-full',
                      student.status === 'active'
                        ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500',
                    ]"
                  >
                    {{ student.status === 'active' ? 'Active' : 'Inactive' }}
                  </span>
                </td>
                <!-- Actions -->
                <td class="px-5 py-4 z-1">
                  <div class="flex items-center gap-1">
                    <!-- Expand -->
                    <button
                      @click="
                        expandedId =
                          expandedId === student.id ? null : student.id
                      "
                      class="size-8 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center transition-colors cursor-pointer"
                      :title="
                        expandedId === student.id ? 'Collapse' : 'View profile'
                      "
                    >
                      <img
                        :src="icons.down"
                        :class="[
                          'size-4 filter-gray-500 dark:filter-gray-400',
                          expandedId === student.id && 'rotate-180',
                        ]"
                      />
                    </button>
                    <!-- Edit -->
                    <button
                      @click="openModal(student)"
                      class="size-8 rounded-full hover:bg-purple-50 dark:hover:bg-purple-900/30 flex items-center justify-center transition-colors cursor-pointer"
                      title="Edit"
                    >
                      <img :src="icons.edit" class="size-4 filter-blue-500" />
                    </button>
                    <!-- Delete -->
                    <button
                      @click="deleteStudent(student.id)"
                      class="size-8 rounded-full hover:bg-rose-50 dark:hover:bg-rose-900/20 flex items-center justify-center transition-colors cursor-pointer"
                      title="Delete"
                    >
                      <img :src="icons.trash" class="size-4 filter-red-500" />
                    </button>
                  </div>
                </td>
              </tr>

              <!-- Expanded profile row -->
              <tr
                v-if="expandedId === student.id"
                class="border-b border-gray-100 dark:border-gray-700"
              >
                <td
                  colspan="7"
                  class="px-6 py-5 bg-purple-50/30 dark:bg-purple-900/10"
                >
                  <div class="flex flex-col md:flex-row gap-6">
                    <!-- Profile card -->
                    <div class="flex items-center gap-4 min-w-56">
                      <div
                        class="size-16 rounded-2xl overflow-hidden bg-purple-100 dark:bg-purple-900/40 shrink-0 flex items-center justify-center"
                      >
                        <img
                          v-if="student.avatar"
                          :src="student.avatar"
                          class="size-full object-cover"
                        />
                        <span
                          v-else
                          class="text-xl font-bold text-purple-600 dark:text-purple-400"
                          >{{ initials(student.name) }}</span
                        >
                      </div>
                      <div>
                        <p class="font-semibold text-gray-900 dark:text-white">
                          {{ student.name }}
                        </p>
                        <p class="text-xs text-gray-400 dark:text-gray-500">
                          {{ student.email }}
                        </p>
                        <p
                          class="text-xs text-gray-400 dark:text-gray-500 mt-0.5"
                        >
                          {{ student.phone }}
                        </p>
                      </div>
                    </div>

                    <!-- Divider -->
                    <div
                      class="hidden md:block w-px bg-purple-100 dark:bg-purple-800"
                    ></div>

                    <!-- Details grid -->
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 flex-1">
                      <div
                        class="bg-white dark:bg-gray-800 rounded-2xl px-4 py-3 border border-purple-100 dark:border-purple-800"
                      >
                        <p
                          class="text-xs text-gray-400 dark:text-gray-500 mb-1"
                        >
                          Grade
                        </p>
                        <p
                          class="font-semibold text-gray-800 dark:text-gray-200"
                        >
                          Grade {{ student.grade }}
                        </p>
                      </div>
                      <div
                        class="bg-white dark:bg-gray-800 rounded-2xl px-4 py-3 border border-purple-100 dark:border-purple-800"
                      >
                        <p
                          class="text-xs text-gray-400 dark:text-gray-500 mb-1"
                        >
                          Attendance
                        </p>
                        <p
                          class="font-semibold"
                          :class="
                            student.attendance >= 80
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : student.attendance >= 60
                                ? 'text-amber-500 dark:text-amber-400'
                                : 'text-rose-500 dark:text-rose-400'
                          "
                        >
                          {{ student.attendance }}%
                        </p>
                      </div>
                      <div
                        class="bg-white dark:bg-gray-800 rounded-2xl px-4 py-3 border border-purple-100 dark:border-purple-800"
                      >
                        <p
                          class="text-xs text-gray-400 dark:text-gray-500 mb-1"
                        >
                          Guardian
                        </p>
                        <p
                          class="font-semibold text-gray-800 dark:text-gray-200 text-sm"
                        >
                          {{ student.guardian }}
                        </p>
                      </div>
                      <div
                        class="bg-white dark:bg-gray-800 rounded-2xl px-4 py-3 border border-purple-100 dark:border-purple-800"
                      >
                        <p
                          class="text-xs text-gray-400 dark:text-gray-500 mb-1"
                        >
                          Enrolled
                        </p>
                        <p
                          class="font-semibold text-gray-800 dark:text-gray-200 text-sm"
                        >
                          {{ student.enrolled }}
                        </p>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
            </template>

            <!-- Empty state -->
            <tr v-if="filteredStudents.length === 0">
              <td colspan="7" class="text-center py-16">
                <div class="flex flex-col items-center gap-2">
                  <img
                    :src="icons.students"
                    class="size-18 filter-gray-500 dark:filter-gray-600"
                  />
                  <p
                    class="text-body text-gray-500 dark:text-gray-400 font-semibold"
                  >
                    No students found
                  </p>
                  <p class="text-xs text-gray-400 dark:text-gray-500">
                    Try adjusting your search or filters
                  </p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Table footer -->
      <div
        class="flex items-center justify-between px-5 py-4 border-t border-gray-100 dark:border-gray-700"
      >
        <p class="text-xs text-gray-400 dark:text-gray-500">
          Showing {{ paginatedStudents.length }} of
          {{ filteredStudents.length }} students
        </p>
        <div class="flex items-center gap-1">
          <button
            :disabled="page === 1"
            @click="page--"
            class="size-8 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 flex items-center justify-center disabled:opacity-40 cursor-pointer"
          >
            <img
              :src="icons.down"
              class="size-4 filter-gray-500 dark:filter-gray-400 rotate-90"
            />
          </button>

          <span class="text-xs text-gray-500 dark:text-gray-400 px-2">
            Page {{ page }} of {{ totalPages }}
          </span>

          <button
            :disabled="page === totalPages"
            @click="page++"
            class="size-8 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 flex items-center justify-center disabled:opacity-40 disabled:hover:bg-gray-100 dark:disabled:hover:bg-gray-700 cursor-pointer"
          >
            <img
              :src="icons.down"
              class="size-4 filter-gray-500 dark:filter-gray-400 rotate-270"
            />
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Add / Edit Modal -->
  <Teleport to="body">
    <div
      v-if="showModal"
      class="fixed inset-0 z-50 flex items-center justify-center px-4"
    >
      <!-- Backdrop -->
      <div
        class="absolute inset-0 bg-black/20 dark:bg-black/50 backdrop-blur-sm"
        @click="showModal = false"
      ></div>

      <!-- Modal card -->
      <div
        class="relative bg-white dark:bg-gray-800 rounded-3xl shadow-xl w-full max-w-lg p-6 z-10 max-h-[90vh] overflow-y-auto"
      >
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-lg font-bold text-gray-900 dark:text-white">
            {{ editingStudent ? 'Edit Student' : 'Add New Student' }}
          </h2>
          <button
            @click="showModal = false"
            class="size-8 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center transition-colors cursor-pointer"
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

        <form class="flex flex-col gap-4" @submit.prevent="saveStudent">
          <!-- Name -->
          <div class="grid grid-cols-2 gap-3">
            <div class="flex flex-col gap-1.5">
              <label
                class="text-xs font-medium text-gray-600 dark:text-gray-400"
                >First Name</label
              >
              <input
                v-model="form.firstName"
                type="text"
                placeholder="Sarah"
                required
                class="px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-full text-sm text-gray-800 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-500 outline-none focus:border-purple-300 dark:focus:border-purple-500 focus:bg-white dark:focus:bg-gray-700 transition-colors"
              />
            </div>
            <div class="flex flex-col gap-1.5">
              <label
                class="text-xs font-medium text-gray-600 dark:text-gray-400"
                >Last Name</label
              >
              <input
                v-model="form.lastName"
                type="text"
                placeholder="Ahmed"
                required
                class="px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-full text-sm text-gray-800 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-500 outline-none focus:border-purple-300 dark:focus:border-purple-500 focus:bg-white dark:focus:bg-gray-700 transition-colors"
              />
            </div>
          </div>

          <!-- Email -->
          <div class="flex flex-col gap-1.5">
            <label class="text-xs font-medium text-gray-600 dark:text-gray-400"
              >Email</label
            >
            <input
              v-model="form.email"
              type="email"
              placeholder="student@school.edu"
              required
              class="px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-full text-sm text-gray-800 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-500 outline-none focus:border-purple-300 dark:focus:border-purple-500 focus:bg-white dark:focus:bg-gray-700 transition-colors"
            />
          </div>

          <!-- Phone + Grade -->
          <div class="grid grid-cols-2 gap-3">
            <div class="flex flex-col gap-1.5">
              <label
                class="text-xs font-medium text-gray-600 dark:text-gray-400"
                >Phone</label
              >
              <input
                v-model="form.phone"
                type="tel"
                placeholder="+92 300 0000000"
                class="px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-full text-sm text-gray-800 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-500 outline-none focus:border-purple-300 dark:focus:border-purple-500 focus:bg-white dark:focus:bg-gray-700 transition-colors"
              />
            </div>
            <div class="flex flex-col gap-1.5">
              <label
                class="text-xs font-medium text-gray-600 dark:text-gray-400"
                >Grade</label
              >
              <select
                v-model="form.grade"
                required
                class="px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-full text-sm text-gray-700 dark:text-gray-300 outline-none focus:border-purple-300 dark:focus:border-purple-500 focus:bg-white dark:focus:bg-gray-700 transition-colors cursor-pointer"
              >
                <option value="">Select grade</option>
                <option v-for="g in grades" :key="g" :value="g">
                  Grade {{ g }}
                </option>
              </select>
            </div>
          </div>

          <!-- Guardian -->
          <div class="flex flex-col gap-1.5">
            <label class="text-xs font-medium text-gray-600 dark:text-gray-400"
              >Guardian Name</label
            >
            <input
              v-model="form.guardian"
              type="text"
              placeholder="Parent / Guardian full name"
              class="px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-full text-sm text-gray-800 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-500 outline-none focus:border-purple-300 dark:focus:border-purple-500 focus:bg-white dark:focus:bg-gray-700 transition-colors"
            />
          </div>

          <!-- Status -->
          <div class="flex flex-col gap-1.5">
            <label class="text-xs font-medium text-gray-600 dark:text-gray-400"
              >Status</label
            >
            <div class="flex gap-2">
              <button
                type="button"
                @click="form.status = 'active'"
                :class="[
                  'flex-1 py-2.5 text-sm font-medium rounded-full border transition-colors cursor-pointer',
                  form.status === 'active'
                    ? 'bg-emerald-50 dark:bg-emerald-900/30 border-emerald-200 dark:border-emerald-700 text-emerald-600 dark:text-emerald-400'
                    : 'bg-gray-50 dark:bg-gray-700 border-gray-100 dark:border-gray-600 text-gray-400 dark:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-600',
                ]"
              >
                Active
              </button>
              <button
                type="button"
                @click="form.status = 'inactive'"
                :class="[
                  'flex-1 py-2.5 text-sm font-medium rounded-full border transition-colors cursor-pointer',
                  form.status === 'inactive'
                    ? 'bg-gray-100 dark:bg-gray-600 border-gray-300 dark:border-gray-500 text-gray-600 dark:text-gray-200'
                    : 'bg-gray-50 dark:bg-gray-700 border-gray-100 dark:border-gray-600 text-gray-400 dark:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-600',
                ]"
              >
                Inactive
              </button>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex gap-3 mt-2">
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
              {{ editingStudent ? 'Save Changes' : 'Add Student' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { v4 as uuidv4 } from 'uuid'
import Header from '@/components/Header.vue'
import { STUDENTS } from '@/mock/students'
import icons from '@/constants/icons'

// ── data ──
const students = ref(STUDENTS)

const grades = ['4', '5', '6', '7', '8']

// ── filters ──
const searchTerm = ref('')
const gradeFilter = ref('all')
const statusFilter = ref('all')
const expandedId = ref(null)
const selected = ref([])
const showExport = ref(false)
// ── pagination ──
const page = ref(1)
const perPage = 8

const filteredStudents = computed(() =>
  students.value.filter((s) => {
    const matchSearch =
      !searchTerm.value ||
      s.name.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      s.email.toLowerCase().includes(searchTerm.value.toLowerCase())
    const matchGrade =
      gradeFilter.value === 'all' || s.grade === gradeFilter.value
    const matchStatus =
      statusFilter.value === 'all' || s.status === statusFilter.value
    return matchSearch && matchGrade && matchStatus
  }),
)

const totalPages = computed(() =>
  Math.ceil(filteredStudents.value.length / perPage),
)

const paginatedStudents = computed(() => {
  const start = (page.value - 1) * perPage
  const end = start + perPage
  return filteredStudents.value.slice(start, end)
})

watch([searchTerm, gradeFilter, statusFilter], () => {
  page.value = 1
})

const allSelected = computed(
  () =>
    filteredStudents.value.length > 0 &&
    filteredStudents.value.every((s) => selected.value.includes(s.id)),
)

const toggleAll = () => {
  if (allSelected.value) selected.value = []
  else selected.value = filteredStudents.value.map((s) => s.id)
}

// ── modal ──
const showModal = ref(false)
const editingStudent = ref(null)
const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  grade: '',
  guardian: '',
  status: 'active',
})

const openModal = (student) => {
  if (student) {
    editingStudent.value = student
    const [firstName, ...rest] = student.name.split(' ')
    form.value = {
      firstName,
      lastName: rest.join(' '),
      email: student.email,
      phone: student.phone,
      grade: student.grade,
      guardian: student.guardian,
      status: student.status,
    }
  } else {
    editingStudent.value = null
    form.value = {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      grade: '',
      guardian: '',
      status: 'active',
    }
  }
  showModal.value = true
}

const saveStudent = () => {
  const name = `${form.value.firstName} ${form.value.lastName}`.trim()
  if (editingStudent.value) {
    const idx = students.value.findIndex(
      (s) => s.id === editingStudent.value.id,
    )
    if (idx !== -1)
      students.value[idx] = {
        ...students.value[idx],
        name,
        email: form.value.email,
        phone: form.value.phone,
        grade: form.value.grade,
        guardian: form.value.guardian,
        status: form.value.status,
      }
  } else {
    students.value.push({
      id: uuidv4(),
      name,
      email: form.value.email,
      phone: form.value.phone,
      grade: form.value.grade,
      guardian: form.value.guardian,
      status: form.value.status,
      attendance: 0,
      enrolled: new Date().toLocaleDateString('en-GB', {
        month: 'short',
        year: 'numeric',
      }),
      avatar: null,
    })
  }
  showModal.value = false
}

const deleteStudent = (id) => {
  if (confirm('Are you sure you want to remove this student?')) {
    students.value = students.value.filter((s) => s.id !== id)
    if (expandedId.value === id) expandedId.value = null
  }
}

// ── helpers ──
const initials = (name) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

// ── export ──
const exportStudents = (format) => {
  const data = students.value
  if (format === 'csv') {
    const headers = [
      'Name',
      'Email',
      'Phone',
      'Grade',
      'Attendance',
      'Status',
      'Guardian',
      'Enrolled',
    ]
    const rows = data.map((s) => [
      s.name,
      s.email,
      s.phone,
      s.grade,
      s.attendance + '%',
      s.status,
      s.guardian,
      s.enrolled,
    ])
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n')
    dl(csv, 'students.csv', 'text/csv')
  } else {
    dl(JSON.stringify(data, null, 2), 'students.json', 'application/json')
  }
  showExport.value = false
}

const dl = (content, filename, type) => {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
</script>
