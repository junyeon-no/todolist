export type User = {
  id: string
  email: string
  createdAt: string
  updatedAt: string
}

export type AuthResponse = {
  message: string
  accessToken: string
  user: User
}

export type Todo = {
  id: string
  userId: string
  title: string
  isCompleted: boolean
  createdAt: string
  updatedAt: string
}

export type TodoResponse = {
  item: Todo
}

export type TodoListResponse = {
  items: Todo[]
  totalCount: number
}

export type ApiErrorPayload = {
  code?: string
  message?: string
}
