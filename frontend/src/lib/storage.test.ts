import { beforeEach, describe, expect, it } from 'vitest'
import {
  clearStoredToken,
  clearStoredUser,
  consumeSessionError,
  getStoredToken,
  getStoredUser,
  setSessionError,
  setStoredToken,
  setStoredUser,
} from './storage'

describe('storage helpers', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('토큰을 저장하고 제거한다', () => {
    expect(getStoredToken()).toBeNull()

    setStoredToken('token')
    expect(getStoredToken()).toBe('token')

    clearStoredToken()
    expect(getStoredToken()).toBeNull()
  })

  it('사용자를 저장하고 읽는다', () => {
    setStoredUser({
      id: 'user-id',
      email: 'user@example.com',
      createdAt: '2026-06-22T07:00:00.000Z',
      updatedAt: '2026-06-22T07:00:00.000Z',
    })

    expect(getStoredUser()).toEqual({
      id: 'user-id',
      email: 'user@example.com',
      createdAt: '2026-06-22T07:00:00.000Z',
      updatedAt: '2026-06-22T07:00:00.000Z',
    })

    clearStoredUser()
    expect(getStoredUser()).toBeNull()
  })

  it('깨진 사용자 JSON은 정리하고 null을 반환한다', () => {
    localStorage.setItem('todolist.user', '{invalid-json')

    expect(getStoredUser()).toBeNull()
    expect(localStorage.getItem('todolist.user')).toBeNull()
  })

  it('세션 메시지는 한번 읽으면 제거된다', () => {
    setSessionError('세션 만료')

    expect(consumeSessionError()).toBe('세션 만료')
    expect(consumeSessionError()).toBeNull()
  })
})
