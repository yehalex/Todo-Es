import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import './App.css'
import TodosApi from './services/api/todos'
import type { Todo } from './types/todo'
import TodoForm from './components/forms/TodoForm'
import Modal from './components/ui/Modal'
import TodoList from './components/common/TodoList'

function App() {
  const [editingId, setEditingId] = useState<number | null>(null)
  const [isCreateOpen, setIsCreateOpen] = useState(false)

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['todos'],
    queryFn: async (): Promise<Todo[]> => {
      const res = await TodosApi.getAll()
      return res.data
    },
  })

  if (isLoading) {
    return <div className="p-4">Loading todos...</div>
  }

  if (isError) {
    return <div className="p-4 text-red-600">Failed to load todos: {(error as Error)?.message}</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto p-6 space-y-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Create Todo</h2>
              </div>
            </div>
            <button
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 shadow-sm hover:shadow-md"
              onClick={() => setIsCreateOpen(true)}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              New Todo
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          {data && <TodoList todos={data} onEdit={setEditingId} />}
        </div>

        <Modal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} title="Create Todo">
          <TodoForm
            mode="create"
            onSuccess={() => setIsCreateOpen(false)}
            onCancel={() => setIsCreateOpen(false)}
          />
        </Modal>

        <Modal isOpen={editingId !== null} onClose={() => setEditingId(null)} title="Edit Todo">
          {editingId !== null && data && (
            <TodoForm
              mode="update"
              todoId={editingId}
              defaultValues={data.find((d) => d.id === editingId)}
              onCancel={() => setEditingId(null)}
              onSuccess={() => setEditingId(null)}
            />
          )}
        </Modal>
      </div>
    </div>
  )
}

export default App
