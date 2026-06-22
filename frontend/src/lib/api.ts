import axios from 'axios'
import type {
  ApiErrorPayload,
  AuthResponse,
  TodoListResponse,
  TodoResponse,
} from '../types'
import {
  clearStoredToken,
  clearStoredUser,
  getStoredToken,
  setSessionError,
} from './storage'

export class ApiError extends Error {
  status: number
  code: string

  constructor(status: number, code: string, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

let unauthorizedHandler: (() => void) | null = null

export function setUnauthorizedHandler(handler: (() => void) | null) {
  unauthorizedHandler = handler
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
})

api.interceptors.request.use((config) => {
  const token = getStoredToken()

  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`)
  }

  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status ?? 500
    const payload = (error.response?.data ?? {}) as ApiErrorPayload
    const code = payload.code ?? 'UNKNOWN_ERROR'
    const message = payload.message ?? '알 수 없는 오류가 발생했습니다.'
    const requestUrl = String(error.config?.url ?? '')
    const isAuthRequest =
      requestUrl.includes('/auth/login') || requestUrl.includes('/auth/signup')

    if (status === 401 && !isAuthRequest) {
      clearStoredToken()
      clearStoredUser()
      setSessionError('인증이 만료되었습니다. 다시 로그인해주세요.')
      unauthorizedHandler?.()
    }

    return Promise.reject(new ApiError(status, code, message))
  },
)

export const authApi = {
  async signup(email: string, password: string) {
    const { data } = await api.post<AuthResponse>('/auth/signup', { email, password })
    return data
  },
  async login(email: string, password: string) {
    const { data } = await api.post<AuthResponse>('/auth/login', { email, password })
    return data
  },
}

export const todoApi = {
  async list() {
    const { data } = await api.get<TodoListResponse>('/todos')
    return data
  },
  async create(title: string) {
    const { data } = await api.post<TodoResponse>('/todos', { title })
    return data
  },
  async update(todoId: string, isCompleted: boolean) {
    const { data } = await api.patch<TodoResponse>(`/todos/${todoId}`, { isCompleted })
    return data
  },
  async remove(todoId: string) {
    await api.delete(`/todos/${todoId}`)
  },
}
