'use client'

import { useState, useEffect, useCallback } from 'react'
import { Todo, FilterType } from '@/types/todo'
import { storage } from '@/lib/storage'

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    // Chargement initial depuis localStorage (lazy initialization)
    return storage.getTodos()
  })
  const [filter, setFilter] = useState<FilterType>('all')
  const [isLoaded, setIsLoaded] = useState(true)

  // Save todos to localStorage when they change
  useEffect(() => {
    storage.saveTodos(todos)
  }, [todos])

  const addTodo = useCallback((text: string) => {
    if (!text.trim()) return
    
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    }
    
    setTodos(prev => [newTodo, ...prev])
  }, [])

  const toggleTodo = useCallback((id: string) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }, [])

  const deleteTodo = useCallback((id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }, [])

  const clearCompleted = useCallback(() => {
    setTodos(prev => prev.filter(todo => !todo.completed))
  }, [])

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const stats = {
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length
  }

  return {
    todos: filteredTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    stats,
    isLoaded
  }
}
