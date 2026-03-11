import { TASK_STATUS } from "@/constants/constant";

const now = new Date().toISOString();

export const mockTasks = [
  /* ===================== TODO ===================== */
  {
    id: "task_1",
    category: { id: "mathematics", name: "Mathematics" },
    title: "Quadratic Equations Practice",
    description:
      "Solve 20 quadratic equations using factorization and quadratic formula.",
    dueDate: "2026-03-06",
    status: TASK_STATUS.TODO,
    progress: { completed: 0, total: 20 },
    participants: [
      { id: "u4", name: "Hassan", avatarUrl: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
      { id: "u4", name: "Hassan", avatarUrl: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
      { id: "u4", name: "Hassan", avatarUrl: "https://images.unsplash.com/photo-1640951613773-54706e06851d?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
    ],
    stats: { views: 8, comments: 1, attachments: 2 },
    createdAt: now,
    updatedAt: now
  },
  {
    id: "task_2",
    category: { id: "science", name: "Science" },
    title: "Photosynthesis Lab Preparation",
    description:
      "Prepare materials and procedure notes for the photosynthesis experiment.",
    dueDate: "2026-03-05",
    status: TASK_STATUS.TODO,
    progress: { completed: 0, total: 5 },
    participants: [
      { id: "u4", name: "Hassan", avatarUrl: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
      {
        id: "u4", name: "Hassan", avatarUrl: 'https://images.unsplash.com/photo-1640951613773-54706e06851d?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
      }
    ],
    stats: { views: 5, comments: 0, attachments: 1 },
    createdAt: now,
    updatedAt: now
  },
  // {
  //   id: "task_3",
  //   category: { id: "english", name: "English" },
  //   title: "Essay Outline Draft",
  //   description:
  //     "Create a structured outline for the argumentative essay on climate change.",
  //   dueDate: "2026-09-15",
  //   status: TASK_STATUS.TODO,
  //   progress: { completed: 0, total: 3 },
  //   participants: [],
  //   stats: { views: 3, comments: 2, attachments: 0 },
  //   createdAt: now,
  //   updatedAt: now
  // },

  /* ===================== IN PROGRESS ===================== */
  {
    id: "task_4",
    category: { id: "math", name: "Mathematics" },
    title: "Algebra Word Problems",
    description:
      "Complete word problems involving linear equations and inequalities.",
    dueDate: "2026-09-08",
    status: TASK_STATUS.IN_PROGRESS,
    progress: { completed: 6, total: 10 },
    participants: [
      { id: "u1", name: "Ali", avatarUrl: "https://plus.unsplash.com/premium_photo-1671656349218-5218444643d8?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
      { id: "u2", name: "Sara", avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=2960&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
    ],
    stats: { views: 18, comments: 4, attachments: 1 },
    createdAt: now,
    updatedAt: now
  },
  {
    id: "task_5",
    category: { id: "science", name: "Science" },
    title: "Human Digestive System Diagram",
    description:
      "Label and explain each part of the digestive system with functions.",
    dueDate: "2026-03-04",
    status: TASK_STATUS.IN_PROGRESS,
    progress: { completed: 3, total: 7 },
    participants: [
      { id: "u3", name: "Ahmed", avatarUrl: "https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
      { id: "u4", name: "Sehar", avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
    ],
    stats: { views: 25, comments: 6, attachments: 3 },
    createdAt: now,
    updatedAt: now
  },
  {
    id: "task_6",
    category: { id: "english", name: "English" },
    title: "Vocabulary Enhancement",
    description:
      "Learn and use 15 advanced vocabulary words in original sentences.",
    dueDate: "2026-03-01",
    status: TASK_STATUS.IN_PROGRESS,
    progress: { completed: 9, total: 15 },
    participants: [
      { id: "u4", name: "Hassan", avatarUrl: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
    ],
    stats: { views: 14, comments: 3, attachments: 0 },
    createdAt: now,
    updatedAt: now
  },

  /* ===================== UNDER REVIEW ===================== */
  // {
  //   id: "task_7",
  //   category: { id: "math", name: "Mathematics" },
  //   title: "Geometry Theorem Assignment",
  //   description:
  //     "Submit proofs for three geometry theorems for instructor review.",
  //   dueDate: "2026-09-05",
  //   status: TASK_STATUS.UNDER_REVIEW,
  //   progress: { completed: 3, total: 3 },
  //   participants: [
  //     { id: "u1", name: "Ali", avatarUrl: "https://i.pravatar.cc/40?img=1" }
  //   ],
  //   stats: { views: 32, comments: 5, attachments: 4 },
  //   createdAt: now,
  //   updatedAt: now
  // },
  // {
  //   id: "task_8",
  //   category: { id: "science", name: "Science" },
  //   title: "Electric Circuits Project",
  //   description:
  //     "Build and submit a working model of a simple electric circuit.",
  //   dueDate: "2026-09-04",
  //   status: TASK_STATUS.UNDER_REVIEW,
  //   progress: { completed: 5, total: 5 },
  //   participants: [
  //     { id: "u2", name: "Sara", avatarUrl: "https://i.pravatar.cc/40?img=5" }
  //   ],
  //   stats: { views: 40, comments: 7, attachments: 5 },
  //   createdAt: now,
  //   updatedAt: now
  // },
  {
    id: "task_9",
    category: { id: "english", name: "English" },
    title: "Poetry Analysis Submission",
    description:
      "Analyze themes and literary devices used in the assigned poem.",
    dueDate: "2026-03-03",
    status: TASK_STATUS.UNDER_REVIEW,
    progress: { completed: 2, total: 2 },
    participants: [
      { id: "u3", name: "Ahmed", avatarUrl: "https://plus.unsplash.com/premium_photo-1689551671541-31a345ce6ae0?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
    ],
    stats: { views: 21, comments: 2, attachments: 1 },
    createdAt: now,
    updatedAt: now
  },

  /* ===================== COMPLETED ===================== */
  {
    id: "task_10",
    category: { id: "mathematics", name: "Mathematics" },
    title: "Fractions & Decimals Quiz",
    description:
      "Complete the quiz covering operations with fractions and decimals.",
    dueDate: "2026-03-03",
    status: TASK_STATUS.COMPLETED,
    progress: { completed: 10, total: 10 },
    participants: [
      { id: "u4", name: "Hassan", avatarUrl: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
      { id: "u4", name: "Hassan", avatarUrl: "https://images.unsplash.com/photo-1624561172888-ac93c696e10c?q=80&w=989&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
    ],
    stats: { views: 55, comments: 9, attachments: 0 },
    createdAt: now,
    updatedAt: now
  },
  // {
  //   id: "task_11",
  //   category: { id: "science", name: "Science" },
  //   title: "States of Matter Presentation",
  //   description:
  //     "Prepare and present slides explaining solid, liquid, and gas states.",
  //   dueDate: "2026-08-28",
  //   status: TASK_STATUS.COMPLETED,
  //   progress: { completed: 6, total: 6 },
  //   participants: [
  //     { id: "u1", name: "Ali", avatarUrl: "https://i.pravatar.cc/40?img=1" }
  //   ],
  //   stats: { views: 60, comments: 11, attachments: 3 },
  //   createdAt: now,
  //   updatedAt: now
  // },
  // {
  //   id: "task_12",
  //   category: { id: "english", name: "English" },
  //   title: "Grammar Correction Worksheet",
  //   description:
  //     "Identify and correct grammatical errors in provided passages.",
  //   dueDate: "2026-08-25",
  //   status: TASK_STATUS.COMPLETED,
  //   progress: { completed: 12, total: 12 },
  //   participants: [
  //     { id: "u2", name: "Sara", avatarUrl: "https://i.pravatar.cc/40?img=5" }
  //   ],
  //   stats: { views: 42, comments: 4, attachments: 0 },
  //   createdAt: now,
  //   updatedAt: now
  // }
];