import icons from '@/constants/icons'


// ── stat cards ──
export const stats = [
  {
    label: 'Total Students',
    value: '36',
    change: '+2 this week',
    icon: icons.totalStudents,
    iconBg: 'bg-purple-50',
    iconColor: 'text-purple-600',
    badgeBg: 'bg-purple-50',
    badgeText: 'text-purple-600',
  },
  {
    label: "Today's Attendance",
    value: '78%',
    change: '+4% vs Mon',
    icon: icons.todayAttendence,
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
    badgeBg: 'bg-emerald-50',
    badgeText: 'text-emerald-600',
  },
  {
    label: 'Announcements',
    value: '3',
    change: '2 unread',
    icon: icons.announcement,
    iconBg: 'bg-amber-50',
    iconColor: 'text-amber-600',
    badgeBg: 'bg-amber-50',
    badgeText: 'text-amber-600',
  },
  {
    label: 'Assignments Due',
    value: '5',
    change: '3 completed',
    icon: icons.assignment,
    iconBg: 'bg-rose-50',
    iconColor: 'text-rose-500',
    badgeBg: 'bg-rose-50',
    badgeText: 'text-rose-500',
  },
]


// ── today's schedule ──
export const todaySchedule = [
  {
    subject: 'Mathematics',
    time: '08:00 – 09:00 AM',
    color: 'bg-purple-400',
    active: false,
  },
  {
    subject: 'Science',
    time: '09:15 – 10:15 AM',
    color: 'bg-emerald-400',
    active: true,
  },
  {
    subject: 'English',
    time: '10:30 – 11:30 AM',
    color: 'bg-amber-400',
    active: false,
  },
  {
    subject: 'History',
    time: '12:00 – 01:00 PM',
    color: 'bg-rose-400',
    active: false,
  },
  {
    subject: 'Art & Craft',
    time: '01:30 – 02:30 PM',
    color: 'bg-purple-400',
    active: false,
  },
]

// ── announcements ──
export const announcements = [
  {
    title: 'Parent-Teacher Meeting — March 15',
    time: '2 hours ago',
    iconBg: 'bg-purple-50',
    iconColor: 'text-purple-500',
  },
  {
    title: 'Science Lab Closed Tomorrow',
    time: 'Yesterday',
    iconBg: 'bg-amber-50',
    iconColor: 'text-amber-500',
  },
  {
    title: 'Term Report Cards Ready',
    time: '2 days ago',
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-500',
  },
]

// ── assignments ──
export const assignments = [
  {
    title: 'Quadratic Equations Sheet',
    subject: 'Math',
    due: 'Today',
    done: true,
    priority: 'High',
    priorityBg: 'bg-rose-50',
    priorityText: 'text-rose-500',
  },
  {
    title: 'Photosynthesis Lab Notes',
    subject: 'Science',
    due: 'Tomorrow',
    done: true,
    priority: 'Medium',
    priorityBg: 'bg-amber-50',
    priorityText: 'text-amber-600',
  },
  {
    title: 'Essay Outline Draft',
    subject: 'English',
    due: 'Mar 12',
    done: false,
    priority: 'Low',
    priorityBg: 'bg-gray-100',
    priorityText: 'text-gray-500',
  },
  {
    title: 'Vocabulary Worksheet',
    subject: 'English',
    due: 'Mar 13',
    done: false,
    priority: 'Medium',
    priorityBg: 'bg-amber-50',
    priorityText: 'text-amber-600',
  },
  {
    title: 'History Chapter Summary',
    subject: 'History',
    due: 'Mar 14',
    done: false,
    priority: 'Low',
    priorityBg: 'bg-gray-100',
    priorityText: 'text-gray-500',
  },
]

// ── attendance bar chart data ──
export const attendanceData = [
  { day: 'Mon', present: 32, absent: 4, total: 36 },
  { day: 'Tue', present: 30, absent: 6, total: 36 },
  { day: 'Wed', present: 34, absent: 2, total: 36 },
  { day: 'Thu', present: 28, absent: 8, total: 36 },
  { day: 'Fri', present: 33, absent: 3, total: 36 },
  { day: 'Sat', present: 31, absent: 5, total: 36 },
  { day: 'Sun', present: 0, absent: 0, total: 36 },
]

export const todayAttendance = { present: 28, absent: 5, late: 3 }
