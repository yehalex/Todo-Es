export interface Todo {
  id: number
  name: string
  content: string
  remarks: string | null
  time: string | null
  date: string | null
  location: string | null
  creator: string
  created_at: string
  updated_at: string
}

export interface CreateTodoInput {
  name: string
  content: string
  remarks?: string | null
  time?: string | null
  date?: string | null
  location?: string | null
  creator: string
}

export interface UpdateTodoInput {
  name: string
  content: string
  remarks?: string | null
  time?: string | null
  date?: string | null
  location?: string | null
  creator: string
}

export type TodoFormData = CreateTodoInput
