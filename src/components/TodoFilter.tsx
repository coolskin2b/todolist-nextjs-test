'use client'

import { FilterType } from '@/types/todo'

interface TodoFilterProps {
  filter: FilterType
  onFilterChange: (filter: FilterType) => void
  stats: {
    total: number
    active: number
    completed: number
  }
  onClearCompleted: () => void
}

export function TodoFilter({ filter, onFilterChange, stats, onClearCompleted }: TodoFilterProps) {
  const filters: { value: FilterType; label: string }[] = [
    { value: 'all', label: 'Toutes' },
    { value: 'active', label: 'Actives' },
    { value: 'completed', label: 'Complétées' }
  ]

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4 border-t border-gray-200 dark:border-gray-700">
      <span className="text-sm text-gray-500 dark:text-gray-400">
        {stats.active} tâche{stats.active !== 1 ? 's' : ''} restante{stats.active !== 1 ? 's' : ''}
      </span>
      
      <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onFilterChange(value)}
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors duration-200
              ${filter === value 
                ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm' 
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
          >
            {label}
          </button>
        ))}
      </div>
      
      {stats.completed > 0 && (
        <button
          onClick={onClearCompleted}
          className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors duration-200"
        >
          Effacer complétées
        </button>
      )}
    </div>
  )
}
