

//features are
 Add, edit, and delete tasks
Mark tasks as complete or in progress  
 Set priority levels and due dates

Filter by status, priority, or search text
Sort by different criteria (date created, priority, etc.)
Dark/light theme (follows your system preference)
 Works on mobile and desktop
Data stays in your browser (localStorage)
 Export your tasks to JSON if you want
 Shows overdue tasks in red
 Some basic stats at the top









Using Tailwind CSS with a custom design system. Has full dark mode support with smooth transitions. Tried to keep the color palette simple and accessible.


Main Task interface:

```typescript
interface Task {
  id: string
  title: string
  description: string
  status: 'todo' | 'in-progress' | 'completed'
  priority: 'low' | 'medium' | 'high'
  createdAt: Date
  updatedAt: Date
  dueDate?: Date
  tags: string[]





 