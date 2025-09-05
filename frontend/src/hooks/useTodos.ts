import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import TodosApi from '@/services/api/todos'
import type { Todo, CreateTodoInput, UpdateTodoInput } from '@/types/todo'
import type { CreateTodoResponse, UpdateTodoResponse, DeleteTodoResponse } from '@/types/api'

const todosKey = (creator?: string) =>
  creator ? (['todos', { creator }] as const) : (['todos'] as const)

export function useTodos(creator?: string) {
  return useQuery({
    queryKey: todosKey(creator),
    queryFn: async (): Promise<Todo[]> => {
      if (creator) {
        const res = await TodosApi.getByCreator(creator)
        return res.data
      }
      const res = await TodosApi.getAll()
      return res.data
    },
    staleTime: 60_000,
  })
}

export function useCreateTodo() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (input: CreateTodoInput): Promise<CreateTodoResponse['data']> => {
      const res = await TodosApi.create(input)
      return res.data
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ['todos'] })
    },
  })
}

export function useUpdateTodo() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (vars: {
      id: number
      data: UpdateTodoInput
    }): Promise<UpdateTodoResponse['data']> => {
      const res = await TodosApi.update(vars.id, vars.data)
      return res.data
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ['todos'] })
    },
  })
}

export function useDeleteTodo() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: number): Promise<DeleteTodoResponse['data']> => {
      const res = await TodosApi.delete(id)
      return res.data
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ['todos'] })
    },
  })
}
