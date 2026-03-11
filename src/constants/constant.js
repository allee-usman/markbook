import icons from '@/constants/icons'

export const MENU_ITEMS = Object.freeze([
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: icons.dashboard,
    multiMenu: false,
    quickCard: false,
    active: false,
    href: '/'
  },
  {
    id: 'students',
    label: 'Students',
    icon: icons.students,
    multiMenu: false,
    quickCard: false,
    active: false,
    href: '/students'
  },
  {
    id: 'attendance',
    label: 'Attendance',
    icon: icons.attendance,
    multiMenu: false,
    quickCard: false,
    active: false,
    href: '/attendance'
  },
  {
    id: 'report',
    label: 'Report',
    icon: icons.report,
    multiMenu: true,
    quickCard: false,
    active: true,
    href: '/report'
  },
  {
    id: 'announcement',
    label: 'Announcement',
    icon: icons.announcement,
    multiMenu: true,
    quickCard: true,
    active: false,
    href: '/announcement'
  },
  {
    id: 'help',
    label: 'Help Center',
    icon: icons.help,
    multiMenu: false,
    quickCard: false,
    active: false,
    href: '/help'
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: icons.settings,
    multiMenu: false,
    quickCard: false,
    active: false,
    href: '/settings'
  }
])

export const PROFILE_DROPDOWN_ITEMS = Object.freeze([
  {
    id: 'my-account',
    label: 'My Account',
    icon: icons.user,
  },
  {
    id: 'invite',
    label: 'Invite Friends',
    icon: icons.invite,

  },
  {
    id: 'support',
    label: 'Support',
    icon: icons.help,
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: icons.settings,
  }
])

export const TASK_STATUS = Object.freeze({
  TODO: "todo",
  IN_PROGRESS: "in_progress",
  UNDER_REVIEW: "under_review",
  COMPLETED: "completed"
});

export const TASK_STATUS_META = {
  todo: { label: "To Do", bg: 'bg-pink-200/60 dark:border-[1.5px] border-pink-950  dark:bg-pink-950/30', color: "gray" },
  in_progress: { label: "In Progress", bg: 'bg-purple-100 dark:border-[1.5px] border-purple-950  dark:bg-purple-950/20', color: "blue" },
  under_review: { label: "Under Review", bg: 'bg-amber-100 dark:border-[1.5px] dark:border-amber-950 dark:bg-amber-950/20', color: "orange" },
  completed: { label: "Completed", bg: 'bg-gray-100 dark:border-[1.5px] dark:border-gray-700 dark:bg-gray-800/50', color: "green" },
};

export const CATEGORIES = Object.freeze([
  { id: 'all', label: 'All', value: 'all' },
  { id: 'mathematics', label: 'Mathematics', value: 'mathematics' },
  { id: 'science', label: 'Science', value: 'science' },
  { id: 'physics', label: 'Physics', value: 'physics' },
  { id: 'urdu', label: 'Urdu', value: 'urdu' },
  { id: 'english', label: 'English', value: 'english' },
  { id: 'biology', label: 'Biology', value: 'biology' },
  { id: 'islamic_studies', label: 'Islamic Studies', value: 'islamic_studies' },
  { id: 'arabic', label: 'Arabic', value: 'arabic' },
  { id: 'pakistan_studies', label: 'Pakistan Studies', value: 'pakistan_studies' }
])