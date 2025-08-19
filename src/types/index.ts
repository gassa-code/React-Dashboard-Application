export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  createdAt: Date;
  updatedAt: Date;
  dueDate?: Date;
  tags: string[];
}

export type TaskStatus = 'todo' | 'in-progress' | 'completed';

export type TaskPriority = 'low' | 'medium' | 'high';

export interface TaskFormData {
  title: string;
  description: string;
  priority: TaskPriority;
  dueDate?: string;
  tags: string[];
}

export interface TaskFilterOptions {
  status?: TaskStatus;
  priority?: TaskPriority;
  search: string;
}

export type SortOption = 'created' | 'updated' | 'priority' | 'dueDate' | 'title';

export type SortDirection = 'asc' | 'desc';

export interface TaskStats {
  total: number;
  completed: number;
  inProgress: number;
  todo: number;
  overdue: number;
}

export interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
}

// Component Props Interfaces
export interface TaskListProps {
  tasks: Task[];
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
  onDeleteTask: (id: string) => void;
  onReorderTasks: (tasks: Task[]) => void;
}

export interface TaskItemProps {
  task: Task;
  onUpdate: (updates: Partial<Task>) => void;
  onDelete: () => void;
}

export interface TaskFormProps {
  onAddTask: (task: TaskFormData) => void;
  isOpen: boolean;
  onClose: () => void;
}

export interface TaskFilterProps {
  filters: TaskFilterOptions;
  onFiltersChange: (filters: TaskFilterOptions) => void;
  sortBy: SortOption;
  sortDirection: SortDirection;
  onSortChange: (sortBy: SortOption, direction: SortDirection) => void;
}

export interface TaskStatsProps {
  stats: TaskStats;
}

export interface ThemeToggleProps {
  className?: string;
}

export interface DashboardProps {
  className?: string;
}
