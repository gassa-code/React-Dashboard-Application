import React from 'react';
import type { TaskStatsProps } from '../types';

export const TaskStats: React.FC<TaskStatsProps> = ({ stats }) => {
  const completionPercentage = stats.total > 0 
    ? Math.round((stats.completed / stats.total) * 100) 
    : 0;

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
      <div className="card p-4">
        <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
          {stats.total}
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400">Total Tasks</div>
      </div>

      <div className="card p-4">
        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
          {stats.todo}
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400">To Do</div>
      </div>

      <div className="card p-4">
        <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
          {stats.inProgress}
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400">In Progress</div>
      </div>

      <div className="card p-4">
        <div className="text-2xl font-bold text-green-600 dark:text-green-400">
          {stats.completed}
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400">Completed</div>
      </div>

      <div className="card p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {completionPercentage}%
          </div>
          {stats.overdue > 0 && (
            <div className="text-sm text-red-600 dark:text-red-400 font-medium">
              {stats.overdue} overdue
            </div>
          )}
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
          Progress
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div
            className="bg-green-600 dark:bg-green-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${completionPercentage}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};
