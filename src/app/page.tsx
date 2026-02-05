import { TodoList } from '@/components/TodoList'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            📝 Nova TodoList
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Créé par l&apos;équipe multi-agents Nova
          </p>
        </header>
        
        <TodoList />
        
        <footer className="mt-12 text-center text-sm text-gray-400 dark:text-gray-500">
          <p>Built with Next.js, TypeScript & Tailwind CSS</p>
          <p className="mt-1">
            🤖 Workflow: Coordinator → Architect → Backend → Frontend → QA → DevOps
          </p>
        </footer>
      </div>
    </main>
  )
}
