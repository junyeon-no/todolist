import type { User } from '../types'

const TOKEN_KEY = 'todolist.accessToken'
const USER_KEY = 'todolist.user'
const SESSION_ERROR_KEY = 'todolist.sessionError'

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function setStoredToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearStoredToken() {
  localStorage.removeItem(TOKEN_KEY)
}

export function getStoredUser(): User | null {
  const raw = localStorage.getItem(USER_KEY)

  if (!raw) {
    return null
  }

  try {
    return JSON.parse(raw) as User
  } catch {
    localStorage.removeItem(USER_KEY)
    return null
  }
}

export function setStoredUser(user: User) {
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export function clearStoredUser() {
  localStorage.removeItem(USER_KEY)
}

export function setSessionError(message: string) {
  localStorage.setItem(SESSION_ERROR_KEY, message)
}

export function consumeSessionError() {
  const message = localStorage.getItem(SESSION_ERROR_KEY)

  if (message) {
    localStorage.removeItem(SESSION_ERROR_KEY)
  }

  return message
}
