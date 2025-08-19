import { useState, useEffect } from 'react'
import type { Task, TaskFormData, TaskFilterOptions, SortOption, SortDirection } from '../types'
import { generateId, filterTasks, sortTasks, getTaskStats, validateTaskForm } from '../utils/taskUtils'
import { saveTasksToStorage, loadTasksFromStorage } from '../utils/storage'

export const useTasks = () => {
  const [taskList, setTaskList] = useState<Task[]>([])
  const [searchFilters, setSearchFilters] = useState<TaskFilterOptions>({
    search: '',
  })
  const [sortType, setSortType] = useState<SortOption>('created')
  const [sortOrder, setSortOrder] = useState<SortDirection>('desc')
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    try {
      const savedData = loadTasksFromStorage()
      if (savedData.length > 0) {
        setTaskList(savedData)
      }
      setError(null)
    } catch (err) {
      setError('Failed to load tasks from storage')
      console.error('Error loading tasks:', err)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      saveTasksToStorage(taskList)
    }, 500)

    return () => clearTimeout(timeoutId)
  }, [taskList])

  const createTask = (formData: TaskFormData) => {
    const validation = validateTaskForm(formData)
    if (!validation.isValid) {
      setError(Object.values(validation.errors).join(', '))
      return false
    }

    const freshTask: Task = {
      id: generateId(),
      title: formData.title.trim(),
      description: formData.description.trim(),
      status: 'todo',
      priority: formData.priority,
      createdAt: new Date(),
      updatedAt: new Date(),
      dueDate: formData.dueDate ? new Date(formData.dueDate) : undefined,
      tags: formData.tags.map(tag => tag.trim()).filter(Boolean),
    }

    setTaskList(prev => [freshTask, ...prev])
    setError(null)
    return true
  }

  const editTask = (id: string, changes: Partial<Task>) => {
    setTaskList(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, ...changes, updatedAt: new Date() }
          : item
      )
    )
  }

  const removeTask = (id: string) => {
    setTaskList(prev => prev.filter(item => item.id !== id))
  }

  const reorderTaskList = (newOrder: Task[]) => {
    setTaskList(newOrder)
  }

  const changeFilters = (newFilters: TaskFilterOptions) => {
    setSearchFilters(newFilters)
  }

  const changeSorting = (newSortBy: SortOption, newDirection: SortDirection) => {
    setSortType(newSortBy)
    setSortOrder(newDirection)
  }

  const deleteCompleted = () => {
    setTaskList(prev => prev.filter(item => item.status !== 'completed'))
  }

  const completeAll = () => {
    setTaskList(prev =>
      prev.map(item =>
        item.status !== 'completed'
          ? { ...item, status: 'completed' as const, updatedAt: new Date() }
          : item
      )
    )
  }

  const copyTask = (id: string) => {
    const original = taskList.find(item => item.id === id)
    if (original) {
      const copy: Task = {
        ...original,
        id: generateId(),
        title: `${original.title} (Copy)`,
        status: 'todo',
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      setTaskList(prev => [copy, ...prev])
    }
  }

  const filteredList = filterTasks(taskList, searchFilters)
  const sortedList = sortTasks(filteredList, sortType, sortOrder)

  const taskStats = getTaskStats(taskList)

  return {
    tasks: sortedList,
    allTasks: taskList,
    filters: searchFilters,
    sortBy: sortType,
    sortDirection: sortOrder,
    stats: taskStats,
    error,
    isLoading,
    
    addTask: createTask,
    updateTask: editTask,
    deleteTask: removeTask,
    reorderTasks: reorderTaskList,
    updateFilters: changeFilters,
    updateSort: changeSorting,
    clearCompleted: deleteCompleted,
    markAllComplete: completeAll,
    duplicateTask: copyTask,
  }
}
