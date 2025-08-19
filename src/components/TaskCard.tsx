import React, { useState } from 'react'
import {
  ClockIcon,
  CalendarIcon,
  TagIcon,
  EllipsisVerticalIcon,
  TrashIcon,
  DocumentDuplicateIcon,
  PencilIcon,
} from '@heroicons/react/24/outline'
import { CheckIcon as CheckSolidIcon } from '@heroicons/react/24/solid'
import type { TaskItemProps, TaskStatus } from '../types'
import { formatDate, isOverdue, getDaysUntilDue, getPriorityColor, getStatusColor } from '../utils/taskUtils'

export const TaskCard: React.FC<TaskItemProps> = ({ task, onUpdate, onDelete }) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState({
    title: task.title,
    description: task.description,
  })

  const toggleStatus = (newStatus: TaskStatus) => {
    onUpdate({ status: newStatus })
  }

  const saveChanges = () => {
    if (!formData.title.trim()) return
    
    onUpdate({
      title: formData.title.trim(),
      description: formData.description.trim(),
    })
    setEditing(false)
  }

  const cancelEdit = () => {
    setFormData({
      title: task.title,
      description: task.description,
    })
    setEditing(false)
  }

  const isOverdueTask = isOverdue(task)
  const daysLeft = task.dueDate ? getDaysUntilDue(task.dueDate) : null

  const getStatusText = (status: TaskStatus) => {
    switch(status) {
      case 'in-progress': return 'In Progress'
      case 'todo': return 'To Do'
      case 'completed': return 'Done'
      default: return status
    }
  }

  return (
    <div className={`
      card p-4 transition-all duration-200 hover:shadow-lg
      ${task.status === 'completed' ? 'opacity-75' : ''}
      ${isOverdueTask ? 'border-l-4 border-red-500' : ''}
    `}>
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 flex-1">
          <button
            onClick={() => toggleStatus(
              task.status === 'completed' ? 'todo' : 'completed'
            )}
            className={`
              flex-shrink-0 w-5 h-5 rounded border-2 transition-all duration-200 mt-0.5
              ${task.status === 'completed'
                ? 'bg-green-500 border-green-500 text-white'
                : 'border-gray-300 dark:border-gray-600 hover:border-green-400'
              }
            `}
          >
            {task.status === 'completed' && <CheckSolidIcon className="w-3 h-3" />}
          </button>

          <div className="flex-1 min-w-0">
            {editing ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  className="input-field text-sm"
                  onKeyPress={(e) => e.key === 'Enter' && saveChanges()}
                />
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  className="input-field text-sm"
                  rows={2}
                />
                <div className="flex gap-2">
                  <button onClick={saveChanges} className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded">
                    Save
                  </button>
                  <button onClick={cancelEdit} className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h3 className={`
                  font-medium text-gray-900 dark:text-gray-100 mb-1
                  ${task.status === 'completed' ? 'line-through' : ''}
                `}>
                  {task.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {task.description}
                </p>
              </>
            )}

            {task.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-3">
                {task.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-xs"
                  >
                    <TagIcon className="w-3 h-3" />
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
              <span className={`px-2 py-1 rounded-full ${getStatusColor(task.status)}`}>
                {getStatusText(task.status)}
              </span>

              <span className={`px-2 py-1 rounded-full ${getPriorityColor(task.priority)}`}>
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
              </span>

              {task.dueDate && (
                <span className={`flex items-center gap-1 ${isOverdueTask ? 'text-red-600 dark:text-red-400' : ''}`}>
                  <CalendarIcon className="w-3 h-3" />
                  {formatDate(task.dueDate)}
                  {daysLeft !== null && daysLeft <= 7 && daysLeft > 0 && (
                    <span className="text-orange-600 dark:text-orange-400">
                      ({daysLeft}d left)
                    </span>
                  )}
                  {isOverdueTask && <span className="text-red-600 dark:text-red-400">(Overdue)</span>}
                </span>
              )}

              <span className="flex items-center gap-1">
                <ClockIcon className="w-3 h-3" />
                {formatDate(task.createdAt)}
              </span>
            </div>
          </div>
        </div>

        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
          >
            <EllipsisVerticalIcon className="w-5 h-5" />
          </button>

          {menuOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setMenuOpen(false)}
              />
              <div className="absolute right-0 top-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-20 min-w-32">
                <button
                  onClick={() => {
                    setEditing(true)
                    setMenuOpen(false)
                  }}
                  className="w-full px-3 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
                >
                  <PencilIcon className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => {
                    setMenuOpen(false)
                  }}
                  className="w-full px-3 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
                >
                  <DocumentDuplicateIcon className="w-4 h-4" />
                  Duplicate
                </button>
                <div className="border-t border-gray-200 dark:border-gray-700 my-1" />
                <button
                  onClick={() => {
                    onDelete()
                    setMenuOpen(false)
                  }}
                  className="w-full px-3 py-2 text-left text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2"
                >
                  <TrashIcon className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
