import React from 'react'
import { TaskCard } from './TaskCard'
import type { TaskListProps } from '../types'

export const TaskList: React.FC<TaskListProps> = ({ 
  tasks, 
  onUpdateTask, 
  onDeleteTask
  // TODO: add drag & drop reordering - maybe use react-beautiful-dnd?
}) => {
  // Empty state - could be more creative here
  if (tasks.length === 0) {
    return (
      <div className="card p-8 text-center">
        <div className="text-gray-400 dark:text-gray-500 mb-4">
          {/* Using inline SVG - could move to separate component */}
          <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
          No tasks yet
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Click the "Add Task" button to create your first task!
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onUpdate={(updates) => onUpdateTask(task.id, updates)}
          onDelete={() => onDeleteTask(task.id)}
        />
      ))}
      
      {/* Debug info - would remove in production */}
      <div className="text-xs text-gray-400 mt-4">
        Showing {tasks.length} task{tasks.length !== 1 ? 's' : ''}
      </div>
    </div>
  )
}
