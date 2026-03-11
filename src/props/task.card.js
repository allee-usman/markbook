
export const taskCardProps = {
  id: String,

  category: {
    id: String,
    name: String
  },

  title: String,

  description: String,

  dueDate: String,          // ISO date

  status: String,       // "todo" | "in_progress" | "under_review" | "completed"

  progress: {
    completed: Number,
    total: Number
  },

  participants: [
    {
      id: String,
      name: String,
      avatarUrl: String
    }
  ],

  stats: {
    views: Number,
    comments: Number,
    attachments: Number
  },

  createdAt: String,
  updatedAt: String
};