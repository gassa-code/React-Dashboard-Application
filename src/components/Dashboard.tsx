import React, { useState } from 'react'
import { PlusIcon, AdjustmentsHorizontalIcon } from '@heroicons/react/24/outline'
import { TaskStats } from './TaskStats'
import { TaskFilter } from './TaskFilter'
import { TaskForm } from './TaskForm'
import { TaskList } from './TaskList'
import { ThemeToggle } from './ThemeToggle'
import { useTasks } from '../hooks/useTasks'
import type { DashboardProps } from '../types'
import { exportTasks } from '../utils/storage'

export const Dashboard: React.FC<DashboardProps> = ({ className = '' }) => {
  const [isFormOpen, setIsFormOpen] = useState(false)
  // Bulk actions - not fully implemented yet but the UI is there
  const [showBulkActions, setShowBulkActions] = useState(false)

  const {
    tasks,
    allTasks,
    filters,
    sortBy,
    sortDirection,
    stats,
    addTask,
    updateTask,
    deleteTask,
    reorderTasks,
    updateFilters,
    updateSort,
    clearCompleted,
    markAllComplete,
  } = useTasks()

  const handleExport = () => {
    exportTasks(allTasks)
  }

  return (
    <div className={`min-h-screen bg-gray-50 dark:bg-gray-900 ${className}`}>
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              My Tasks
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {stats.total > 0 ? 
                `${stats.completed} of ${stats.total} tasks completed` : 
                'Ready to be productive? Add your first task!'
              }
            </p>
          </div>
          <div className="flex items-center gap-3 mt-4 sm:mt-0">
            <ThemeToggle />
            <button
              onClick={() => setShowBulkActions(!showBulkActions)}
              className="btn-secondary flex items-center gap-2"
            >
              <AdjustmentsHorizontalIcon className="w-4 h-4" />
              Actions
            </button>
            <button
              onClick={() => setIsFormOpen(true)}
              className="btn-primary flex items-center gap-2"
            >
              <PlusIcon className="w-4 h-4" />
              Add Task
            </button>
          </div>
        </div>

        {/* Bulk Actions */}
        {showBulkActions && (
          <div className="card p-4 mb-6 animate-slide-up">
            <div className="flex flex-wrap gap-3">
              <button
                onClick={markAllComplete}
                className="btn-secondary text-sm"
                disabled={stats.total === 0}
              >
                Mark All Complete
              </button>
              <button
                onClick={clearCompleted}
                className="btn-secondary text-sm"
                disabled={stats.completed === 0}
              >
                Clear Completed ({stats.completed})
              </button>
              <button
                onClick={handleExport}
                className="btn-secondary text-sm"
                disabled={stats.total === 0}
              >
                Export Tasks
              </button>
            </div>
          </div>
        )}

        {/* Task Statistics */}
        <TaskStats stats={stats} />

        {/* Task Filter */}
        <TaskFilter
          filters={filters}
          onFiltersChange={updateFilters}
          sortBy={sortBy}
          sortDirection={sortDirection}
          onSortChange={updateSort}
        />

        {/* Task List */}
        <TaskList
          tasks={tasks}
          onUpdateTask={updateTask}
          onDeleteTask={deleteTask}
          onReorderTasks={reorderTasks}
        />

        {/* Task Form Modal */}
        <TaskForm
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          onAddTask={(taskData) => {
            addTask(taskData)
            return Promise.resolve()
          }}
        />
      </div>
    </div>
  )
}
