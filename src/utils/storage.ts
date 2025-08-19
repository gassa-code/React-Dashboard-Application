import type { Task } from '../types';

const STORAGE_KEY = 'task-dashboard-data';
const THEME_KEY = 'task-dashboard-theme';

export const saveTasksToStorage = (tasks: Task[]): void => {
  try {
    const serializedTasks = JSON.stringify(tasks);
    localStorage.setItem(STORAGE_KEY, serializedTasks);
  } catch (error) {
    console.error('Error saving tasks to localStorage:', error);
  }
};

export const loadTasksFromStorage = (): Task[] => {
  try {
    const serializedTasks = localStorage.getItem(STORAGE_KEY);
    if (serializedTasks === null) {
      return [];
    }
    
    const tasks = JSON.parse(serializedTasks);
    // Convert date strings back to Date objects
    return tasks.map((task: Task) => ({
      ...task,
      createdAt: new Date(task.createdAt),
      updatedAt: new Date(task.updatedAt),
      dueDate: task.dueDate ? new Date(task.dueDate) : undefined,
    }));
  } catch (error) {
    console.error('Error loading tasks from localStorage:', error);
    return [];
  }
};

export const saveThemeToStorage = (isDark: boolean): void => {
  try {
    localStorage.setItem(THEME_KEY, JSON.stringify(isDark));
  } catch (error) {
    console.error('Error saving theme to localStorage:', error);
  }
};

export const loadThemeFromStorage = (): boolean => {
  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === null) {
      // Default to system preference
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return JSON.parse(savedTheme);
  } catch (error) {
    console.error('Error loading theme from localStorage:', error);
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
};

export const exportTasks = (tasks: Task[]): void => {
  try {
    const dataStr = JSON.stringify(tasks, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `tasks-export-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    linkElement.remove();
  } catch (error) {
    console.error('Error exporting tasks:', error);
  }
};

export const importTasks = (file: File): Promise<Task[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const importedTasks = JSON.parse(content);
        
        // Validate and convert the imported data
        const validTasks = importedTasks.map((task: Task) => ({
          ...task,
          createdAt: new Date(task.createdAt),
          updatedAt: new Date(task.updatedAt),
          dueDate: task.dueDate ? new Date(task.dueDate) : undefined,
        }));
        
        resolve(validTasks);
      } catch {
        reject(new Error('Invalid file format'));
      }
    };
    
    reader.onerror = () => {
      reject(new Error('Error reading file'));
    };
    
    reader.readAsText(file);
  });
};

export const clearStorage = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(THEME_KEY);
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
};
