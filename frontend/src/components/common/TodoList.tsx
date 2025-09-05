import type { Todo } from '../../types/todo'
import TodoItem from './TodoItem'

interface TodoListProps {
  todos: Todo[]
  onEdit: (id: number) => void
}

export default function TodoList({ todos, onEdit }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        </div>
        <p className="text-gray-500 text-lg font-medium">No todos yet</p>
        <p className="text-gray-400 text-sm mt-1">Create your first todo to get started!</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {todos.map((todo) => (
        <div
          key={todo.id}
          className="bg-gray-50 border border-gray-200 rounded-lg overflow-hidden hover:shadow-sm transition-shadow duration-200"
        >
          <TodoItem todo={todo} onEdit={onEdit} />
        </div>
      ))}
    </div>
  )
}
