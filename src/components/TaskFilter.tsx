import React, { useState } from 'react';
import { 
  MagnifyingGlassIcon, 
  FunnelIcon, 
  ArrowUpIcon, 
  ArrowDownIcon 
} from '@heroicons/react/24/outline';
import type { TaskFilterProps, TaskStatus, TaskPriority, SortOption } from '../types';

export const TaskFilter: React.FC<TaskFilterProps> = ({
  filters,
  onFiltersChange,
  sortBy,
  sortDirection,
  onSortChange,
}) => {
  const [showFilters, setShowFilters] = useState(false);

  function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
    onFiltersChange({
      ...filters,
      search: e.target.value,
    });
  }

  function handleStatusChange(status: TaskStatus | undefined) {
    onFiltersChange({
      ...filters,
      status,
    });
  }

  function handlePriorityChange(priority: TaskPriority | undefined) {
    onFiltersChange({
      ...filters,
      priority,
    });
  }

  function handleSort(newSortBy: SortOption) {
    if (newSortBy === sortBy) {
      onSortChange(sortBy, sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      onSortChange(newSortBy, 'desc');
    }
  }

  function clearFilters() {
    onFiltersChange({
      search: '',
      status: undefined,
      priority: undefined,
    });
  }

  const hasActiveFilters = filters.status || filters.priority || filters.search;

  return (
    <div className="card p-4 mb-6">
      <div className="relative mb-4">
        <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search tasks..."
          value={filters.search}
          onChange={handleSearch}
          className="input-field pl-10"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`
            flex items-center gap-2 px-3 py-2 rounded-lg transition-colors duration-200
            ${showFilters 
              ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300' 
              : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }
          `}
        >
          <FunnelIcon className="w-4 h-4" />
          Filters
          {hasActiveFilters && (
            <span className="w-2 h-2 bg-primary-600 rounded-full"></span>
          )}
        </button>

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600 dark:text-gray-400">Sort by:</span>
          {(['title', 'created', 'updated', 'priority', 'dueDate'] as SortOption[]).map((option) => (
            <button
              key={option}
              onClick={() => handleSort(option)}
              className={`
                flex items-center gap-1 px-2 py-1 rounded text-sm transition-colors duration-200
                ${sortBy === option
                  ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                }
              `}
            >
              {option.charAt(0).toUpperCase() + option.slice(1)}
              {sortBy === option && (
                sortDirection === 'asc' 
                  ? <ArrowUpIcon className="w-3 h-3" />
                  : <ArrowDownIcon className="w-3 h-3" />
              )}
            </button>
          ))}
        </div>

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
          >
            Clear Filters
          </button>
        )}
      </div>

      {showFilters && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Status
              </label>
              <select
                value={filters.status || ''}
                onChange={(e) => handleStatusChange(e.target.value as TaskStatus || undefined)}
                className="input-field"
              >
                <option value="">All Statuses</option>
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Priority
              </label>
              <select
                value={filters.priority || ''}
                onChange={(e) => handlePriorityChange(e.target.value as TaskPriority || undefined)}
                className="input-field"
              >
                <option value="">All Priorities</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
