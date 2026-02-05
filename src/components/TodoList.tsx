'use client'

import { useTodos } from '@/hooks/useTodos'
import { AddTodo } from './AddTodo'
import { TodoItem } from './TodoItem'
import { TodoFilter } from './TodoFilter'

export function TodoList() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    stats,
    isLoaded
  } = useTodos()

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <AddTodo onAdd={addTodo} />
      
      <div className="space-y-2">
        {todos.length === 0 ? (
          <div className="text-center py-12 text-gray-400 dark:text-gray-500">
            {filter === 'all' 
              ? 'Aucune tâche pour le moment. Ajoutez-en une !'
              : filter === 'active'
              ? 'Aucune tâche active.'
              : 'Aucune tâche complétée.'}
          </div>
        ) : (
          todos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))
        )}
      </div>
      
      {stats.total > 0 && (
        <TodoFilter
          filter={filter}
          onFilterChange={setFilter}
          stats={stats}
          onClearCompleted={clearCompleted}
        />
      )}
    </div>
  )
}
