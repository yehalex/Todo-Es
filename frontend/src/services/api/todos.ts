import apiClient from './client'
import { Todo, CreateTodoInput, UpdateTodoInput } from '@/types/todo'
import {
  TodoListResponse,
  TodoResponse,
  CreateTodoResponse,
  UpdateTodoResponse,
  DeleteTodoResponse,
} from '@/types/api'

export class TodosApi {
  // Get all todos
  static async getAll(): Promise<TodoListResponse> {
    return apiClient.get<Todo[]>('/todos')
  }

  // Get todo by ID
  static async getById(id: number): Promise<TodoResponse> {
    return apiClient.get<Todo>(`/todos/${id}`)
  }

  // Get todos by creator
  static async getByCreator(creator: string): Promise<TodoListResponse> {
    return apiClient.get<Todo[]>(`/todos/creator/${creator}`)
  }

  // Create new todo
  static async create(todoData: CreateTodoInput): Promise<CreateTodoResponse> {
    return apiClient.post<Todo, CreateTodoInput>('/todos', todoData)
  }

  // Update todo
  static async update(id: number, todoData: UpdateTodoInput): Promise<UpdateTodoResponse> {
    return apiClient.put<Todo, UpdateTodoInput>(`/todos/${id}`, todoData)
  }

  // Delete todo
  static async delete(id: number): Promise<DeleteTodoResponse> {
    return apiClient.delete<Todo>(`/todos/${id}`)
  }
}

export default TodosApi
