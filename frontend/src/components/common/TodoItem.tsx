import type { Todo } from '@/types/todo'
import { useDeleteTodo } from '@/hooks/useTodos'

interface TodoItemProps {
  todo: Todo
  onEdit: (id: number) => void
}

export default function TodoItem({ todo, onEdit }: TodoItemProps) {
  const deleteTodoMutation = useDeleteTodo()

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      try {
        await deleteTodoMutation.mutateAsync(todo.id)
      } catch (error) {
        console.error('Failed to delete todo:', error)
      }
    }
  }

  return (
    <div className="px-6 py-6">
      <div className="mb-3">
        <h3 className="text-xl font-semibold text-gray-900 text-left">{todo.name}</h3>
      </div>

      <div className="mb-4">
        <p className="text-gray-700 text-left">{todo.content}</p>
      </div>

      {(todo.date || todo.time) && (
        <div className="mb-4 flex items-center space-x-6 text-left">
          {todo.date && (
            <p className="text-sm text-gray-600">
              <span className="font-medium">Date:</span> {new Date(todo.date).toLocaleDateString()}
            </p>
          )}
          {todo.time && (
            <p className="text-sm text-gray-600">
              <span className="font-medium">Time:</span> {todo.time}
            </p>
          )}
        </div>
      )}

      {(todo.remarks || todo.location) && (
        <div className="mb-4 space-y-2 text-left">
          {todo.remarks && (
            <p className="text-sm text-gray-600">
              <span className="font-medium">Remarks:</span> {todo.remarks}
            </p>
          )}
          {todo.location && (
            <p className="text-sm text-gray-600">
              <span className="font-medium">Location:</span> {todo.location}
            </p>
          )}
        </div>
      )}

      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <p className="text-sm text-gray-500 text-left">Creator: {todo.creator}</p>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onEdit(todo.id)}
            className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors px-3 py-1 rounded hover:bg-indigo-50"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            disabled={deleteTodoMutation.isPending}
            className="font-medium text-red-600 hover:text-red-500 transition-colors px-3 py-1 rounded hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {deleteTodoMutation.isPending ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  )
}
