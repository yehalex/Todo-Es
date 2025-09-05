import { useEffect, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { useCreateTodo, useUpdateTodo } from '@/hooks/useTodos'
import type { Todo, CreateTodoInput } from '@/types/todo'

export type TodoFormMode = 'create' | 'update'

interface TodoFormProps {
  mode?: TodoFormMode
  defaultValues?: Partial<Todo> | undefined
  todoId?: number
  onSuccess?: () => void
  onCancel?: () => void
}

const TIME_REGEX = /^([0-1]?\d|2[0-3]):[0-5]\d$/
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/

// turn date input into YYYY-MM-DD
function toYmd(value?: string | null): string | null {
  if (!value) return null
  try {
    const iso = new Date(value).toISOString()
    return iso.split('T')[0]
  } catch {
    return typeof value === 'string' && value.length >= 10 ? value.slice(0, 10) : null
  }
}

// turn time input into HH:MM
function toHm(value?: string | null): string | null {
  if (!value) return null
  if (typeof value !== 'string') return null
  const match = value.match(/^([0-1]?\d|2[0-3]):([0-5]\d)(?::[0-5]\d)?$/)
  if (!match) return null
  const [, hh, mm] = match
  const hour = String(hh).padStart(2, '0')
  return `${hour}:${mm}`
}

const validateTime = (value: string | null | undefined) => {
  if (!value || value === '') return true
  return TIME_REGEX.test(value) || 'Time must be in HH:MM format'
}

const validateDate = (value: string | null | undefined) => {
  if (!value || value === '') return true
  if (!DATE_REGEX.test(value)) return 'Date must be in YYYY-MM-DD format'
  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().split('T')[0] !== value) {
    return 'Date must be a valid date'
  }
  return true
}

const toFormDefaults = (v?: Partial<Todo>): CreateTodoInput => ({
  name: v?.name ?? '',
  content: v?.content ?? '',
  creator: v?.creator ?? '',
  remarks: v?.remarks ?? null,
  time: toHm(v?.time) ?? null,
  date: toYmd(v?.date) ?? null,
  location: v?.location ?? null,
})

export default function TodoForm({
  mode = 'create',
  defaultValues,
  todoId,
  onSuccess,
  onCancel,
}: TodoFormProps) {
  const initialDefaults = useMemo(() => toFormDefaults(defaultValues), [defaultValues])

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateTodoInput>({
    defaultValues: initialDefaults,
  })

  useEffect(() => {
    reset(initialDefaults)
  }, [initialDefaults, reset])

  const { mutateAsync: createTodo, isPending: isCreating } = useCreateTodo()
  const { mutateAsync: updateTodo, isPending: isUpdating } = useUpdateTodo()

  const onSubmit = handleSubmit(async (data) => {
    const payload: CreateTodoInput = {
      name: data.name,
      content: data.content,
      creator: data.creator,
      remarks: data.remarks || null,
      time: data.time || null,
      date: data.date || null,
      location: data.location || null,
    }

    if (mode === 'create') {
      await createTodo(payload)
      reset(toFormDefaults())
    } else {
      if (!todoId) return
      await updateTodo({ id: todoId, data: payload })
    }

    onSuccess?.()
  })

  const isSubmitting = isCreating || isUpdating
  const submitLabel =
    mode === 'create'
      ? isSubmitting
        ? 'Creating...'
        : 'Create Todo'
      : isSubmitting
        ? 'Updating...'
        : 'Update Todo'

  return (
    <form onSubmit={onSubmit} className="space-y-3 p-4 border rounded-md">
      <div>
        <label className="block text-sm font-medium">Name</label>
        <input
          {...register('name', {
            required: 'Name is required and cannot be empty',
            maxLength: { value: 255, message: 'Name must be less than 255 characters' },
            setValueAs: (v) => (typeof v === 'string' ? v.trim() : v),
          })}
          className="mt-1 w-full border px-2 py-1 rounded"
          aria-invalid={!!errors.name || undefined}
        />
        {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium">Content</label>
        <textarea
          {...register('content', {
            required: 'Content is required and cannot be empty',
            setValueAs: (v) => (typeof v === 'string' ? v.trim() : v),
          })}
          className="mt-1 w-full border px-2 py-1 rounded"
          rows={3}
          aria-invalid={!!errors.content || undefined}
        />
        {errors.content && <p className="text-xs text-red-600 mt-1">{errors.content.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium">Creator</label>
        <input
          {...register('creator', {
            required: 'Creator is required and cannot be empty',
            maxLength: { value: 255, message: 'Creator must be less than 255 characters' },
            setValueAs: (v) => (typeof v === 'string' ? v.trim() : v),
          })}
          className="mt-1 w-full border px-2 py-1 rounded"
          aria-invalid={!!errors.creator || undefined}
        />
        {errors.creator && <p className="text-xs text-red-600 mt-1">{errors.creator.message}</p>}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
        <div>
          <label className="block text-sm font-medium">Remarks</label>
          <input
            {...register('remarks', {
              setValueAs: (v) => (typeof v === 'string' ? v.trim() : v),
            })}
            className="mt-1 w-full border px-2 py-1 rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Time</label>
          <input
            type="time"
            {...register('time', { validate: validateTime })}
            className="mt-1 w-full border px-2 py-1 rounded"
          />
          {errors.time && (
            <p className="text-xs text-red-600 mt-1">{errors.time.message as string}</p>
          )}
          {!errors.time && <p className="text-xs text-gray-500 mt-1">Format: HH:MM</p>}
        </div>
        <div>
          <label className="block text-sm font-medium">Date</label>
          <input
            type="date"
            {...register('date', { validate: validateDate })}
            className="mt-1 w-full border px-2 py-1 rounded"
          />
          {errors.date && (
            <p className="text-xs text-red-600 mt-1">{errors.date.message as string}</p>
          )}
          {!errors.date && <p className="text-xs text-gray-500 mt-1">Format: YYYY-MM-DD</p>}
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium">Location</label>
        <input
          {...register('location', {
            maxLength: { value: 255, message: 'Location must be less than 255 characters' },
            setValueAs: (v) => (typeof v === 'string' ? v.trim() : v),
          })}
          className="mt-1 w-full border px-2 py-1 rounded"
        />
        {errors.location && <p className="text-xs text-red-600 mt-1">{errors.location.message}</p>}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
          disabled={isSubmitting}
        >
          {submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="border px-4 py-2 rounded"
            disabled={isSubmitting}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
