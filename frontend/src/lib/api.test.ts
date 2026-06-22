import { beforeEach, describe, expect, it, vi } from 'vitest'

const requestHandlers: Array<(config: any) => any> = []
const responseRejectedHandlers: Array<(error: any) => any> = []

const instance = {
  post: vi.fn(),
  get: vi.fn(),
  patch: vi.fn(),
  delete: vi.fn(),
  interceptors: {
    request: {
      use: vi.fn((fulfilled) => {
        requestHandlers.push(fulfilled)
      }),
    },
    response: {
      use: vi.fn((_fulfilled, rejected) => {
        responseRejectedHandlers.push(rejected)
      }),
    },
  },
}

vi.mock('axios', () => ({
  default: {
    create: vi.fn(() => instance),
  },
}))

describe('api client', () => {
  beforeEach(async () => {
    vi.resetModules()
    vi.clearAllMocks()
    requestHandlers.length = 0
    responseRejectedHandlers.length = 0
    localStorage.clear()
    instance.post.mockReset()
    instance.get.mockReset()
    instance.patch.mockReset()
    instance.delete.mockReset()
    await import('./api')
  })

  it('요청 인터셉터가 Authorization 헤더를 주입한다', async () => {
    localStorage.setItem('todolist.accessToken', 'token')
    await import('./api')

    const config = {
      headers: {
        set: vi.fn(),
      },
    }

    requestHandlers[0](config)

    expect(config.headers.set).toHaveBeenCalledWith('Authorization', 'Bearer token')
  })

  it('401 응답이면 세션을 비우고 핸들러를 호출한다', async () => {
    localStorage.setItem('todolist.accessToken', 'token')
    localStorage.setItem('todolist.user', JSON.stringify({ id: 'user-id' }))

    const { ApiError, setUnauthorizedHandler } = await import('./api')
    const handler = vi.fn()
    setUnauthorizedHandler(handler)

    const error = {
      response: {
        status: 401,
        data: {
          code: 'UNAUTHORIZED',
          message: '유효한 인증 토큰이 필요합니다.',
        },
      },
      config: {
        url: '/todos',
      },
    }

    await expect(responseRejectedHandlers[0](error)).rejects.toBeInstanceOf(ApiError)
    expect(localStorage.getItem('todolist.accessToken')).toBeNull()
    expect(localStorage.getItem('todolist.user')).toBeNull()
    expect(localStorage.getItem('todolist.sessionError')).toBe(
      '인증이 만료되었습니다. 다시 로그인해주세요.',
    )
    expect(handler).toHaveBeenCalled()
  })

  it('로그인 401은 세션 만료 처리 없이 ApiError만 반환한다', async () => {
    const { ApiError } = await import('./api')
    const error = {
      response: {
        status: 401,
        data: {
          code: 'INVALID_CREDENTIALS',
          message: '이메일 또는 비밀번호가 올바르지 않습니다.',
        },
      },
      config: {
        url: '/auth/login',
      },
    }

    await expect(responseRejectedHandlers[0](error)).rejects.toBeInstanceOf(ApiError)
    expect(localStorage.getItem('todolist.sessionError')).toBeNull()
  })

  it('authApi와 todoApi가 각 엔드포인트를 호출한다', async () => {
    const { authApi, todoApi } = await import('./api')

    instance.post
      .mockResolvedValueOnce({ data: { accessToken: 'token' } })
      .mockResolvedValueOnce({ data: { accessToken: 'token' } })
      .mockResolvedValueOnce({ data: { item: { id: 'todo-1' } } })
    instance.get.mockResolvedValueOnce({ data: { items: [], totalCount: 0 } })
    instance.patch.mockResolvedValueOnce({ data: { item: { id: 'todo-1' } } })
    instance.delete.mockResolvedValueOnce({})

    await authApi.signup('user@example.com', 'Password123!')
    await authApi.login('user@example.com', 'Password123!')
    await todoApi.list()
    await todoApi.create('할 일')
    await todoApi.update('todo-1', true)
    await todoApi.remove('todo-1')

    expect(instance.post).toHaveBeenNthCalledWith(1, '/auth/signup', {
      email: 'user@example.com',
      password: 'Password123!',
    })
    expect(instance.post).toHaveBeenNthCalledWith(2, '/auth/login', {
      email: 'user@example.com',
      password: 'Password123!',
    })
    expect(instance.get).toHaveBeenCalledWith('/todos')
    expect(instance.post).toHaveBeenNthCalledWith(3, '/todos', { title: '할 일' })
    expect(instance.patch).toHaveBeenCalledWith('/todos/todo-1', { isCompleted: true })
    expect(instance.delete).toHaveBeenCalledWith('/todos/todo-1')
  })
})
