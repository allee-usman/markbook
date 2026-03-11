import icons from "@/constants/icons"

export const faqSections = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    dot: 'bg-purple-400',
    icon: icons.rocket,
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
    icon: icons.students,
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
    icon: icons.attendance,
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
    icon: icons.announcement,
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
    icon: icons.settings,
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

export const quickLinks = [
  {
    label: 'Getting Started',
    target: 'getting-started',
    icon: icons.rocket,
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
  {
    label: 'Manage Students',
    target: 'students',
    icon: icons.students,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    label: 'Attendance',
    target: 'attendance',
    icon: icons.calender,
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
  },
  {
    label: 'Announcements',
    target: 'announcements',
    icon: icons.notificationBell,
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
  },
  {
    label: 'Account & Settings',
    target: 'settings',
    icon: icons.user,
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
]

export const videos = [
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

// export 