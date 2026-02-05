import { Todo } from '@/types/todo'

const STORAGE_KEY = 'nova-todos'

export const storage = {
  getTodos: (): Todo[] => {
    if (typeof window === 'undefined') return []
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  },

  saveTodos: (todos: Todo[]): void => {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  },

  clearTodos: (): void => {
    if (typeof window === 'undefined') return
    localStorage.removeItem(STORAGE_KEY)
  }
}
