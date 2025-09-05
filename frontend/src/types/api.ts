import type { Todo } from './todo'

export type ApiResponse<T> = {
  success: true
  data: T
  message: string
}

export type ApiError = {
  success: false
  message: string
  error?: string
}

export type TodoListResponse = ApiResponse<Todo[]>
export type TodoResponse = ApiResponse<Todo>
export type CreateTodoResponse = ApiResponse<Todo>
export type UpdateTodoResponse = ApiResponse<Todo>
export type DeleteTodoResponse = ApiResponse<Todo>
