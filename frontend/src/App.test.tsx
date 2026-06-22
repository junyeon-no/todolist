import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { ApiError, authApi, todoApi } from './lib/api'
import { AuthProvider } from './providers/auth-provider'

vi.mock('./lib/api', async () => {
  const actual = await vi.importActual<typeof import('./lib/api')>('./lib/api')
  return {
    ...actual,
    authApi: {
      signup: vi.fn(),
      login: vi.fn(),
    },
    todoApi: {
      list: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      remove: vi.fn(),
    },
  }
})

function renderApp(initialEntries = ['/login']) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </MemoryRouter>,
  )
}

describe('TodoList frontend', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
  })

  afterEach(() => {
    cleanup()
  })

  it('비로그인 상태에서 홈 접근 시 로그인으로 리다이렉트한다', async () => {
    renderApp(['/'])

    expect(await screen.findByText('다시 로그인하고 할 일 목록을 확인하세요')).toBeInTheDocument()
  })

  it('회원가입 성공 시 홈으로 이동한다', async () => {
    vi.mocked(authApi.signup).mockResolvedValue({
      message: '회원가입이 완료되었습니다.',
      accessToken: 'token',
      user: {
        id: 'user-id',
        email: 'user@example.com',
        createdAt: '2026-06-22T07:00:00.000Z',
        updatedAt: '2026-06-22T07:00:00.000Z',
      },
    })
    vi.mocked(todoApi.list).mockResolvedValue({
      items: [],
      totalCount: 0,
    })

    renderApp(['/signup'])

    await userEvent.type(screen.getByLabelText('이메일'), 'user@example.com')
    await userEvent.type(screen.getByLabelText('비밀번호'), 'Password123!')
    await userEvent.type(screen.getByLabelText('비밀번호 확인'), 'Password123!')
    await userEvent.click(screen.getByRole('button', { name: '회원가입' }))

    expect(await screen.findByText('아직 등록된 할 일이 없습니다.')).toBeInTheDocument()
  })

  it('로그인 실패 시 오류 메시지를 보여준다', async () => {
    vi.mocked(authApi.login).mockRejectedValue(
      new ApiError(401, 'INVALID_CREDENTIALS', '이메일 또는 비밀번호가 올바르지 않습니다.'),
    )

    renderApp(['/login'])

    await userEvent.type(screen.getByLabelText('이메일'), 'user@example.com')
    await userEvent.type(screen.getByLabelText('비밀번호'), 'Password123!')
    await userEvent.click(screen.getByRole('button', { name: '로그인' }))

    expect(
      await screen.findByText('이메일 또는 비밀번호가 올바르지 않습니다.'),
    ).toBeInTheDocument()
  })

  it('할 일 목록을 불러오고 추가, 완료, 삭제를 반영한다', async () => {
    localStorage.setItem('todolist.accessToken', 'token')
    localStorage.setItem(
      'todolist.user',
      JSON.stringify({
        id: 'user-id',
        email: 'user@example.com',
        createdAt: '2026-06-22T07:00:00.000Z',
        updatedAt: '2026-06-22T07:00:00.000Z',
      }),
    )

    vi.mocked(todoApi.list).mockResolvedValue({
      items: [
        {
          id: 'todo-1',
          userId: 'user-id',
          title: '첫 할 일',
          isCompleted: false,
          createdAt: '2026-06-22T07:00:00.000Z',
          updatedAt: '2026-06-22T07:00:00.000Z',
        },
      ],
      totalCount: 1,
    })
    vi.mocked(todoApi.create).mockResolvedValue({
      item: {
        id: 'todo-2',
        userId: 'user-id',
        title: '둘째 할 일',
        isCompleted: false,
        createdAt: '2026-06-22T07:01:00.000Z',
        updatedAt: '2026-06-22T07:01:00.000Z',
      },
    })
    vi.mocked(todoApi.update).mockResolvedValue({
      item: {
        id: 'todo-1',
        userId: 'user-id',
        title: '첫 할 일',
        isCompleted: true,
        createdAt: '2026-06-22T07:00:00.000Z',
        updatedAt: '2026-06-22T07:10:00.000Z',
      },
    })
    vi.mocked(todoApi.remove).mockResolvedValue(undefined)

    renderApp(['/'])

    expect(await screen.findByText('첫 할 일')).toBeInTheDocument()

    await userEvent.type(screen.getByLabelText('새 할 일'), '둘째 할 일')
    await userEvent.click(screen.getByRole('button', { name: '추가' }))
    expect(await screen.findByText('둘째 할 일')).toBeInTheDocument()

    const firstTodoRow = screen.getByText('첫 할 일').closest('li')
    const firstTodoCheckbox = firstTodoRow?.querySelector('input[type="checkbox"]')

    if (!(firstTodoCheckbox instanceof HTMLInputElement)) {
      throw new Error('첫 할 일 체크박스를 찾지 못했습니다.')
    }

    await userEvent.click(firstTodoCheckbox)
    await waitFor(() => expect(todoApi.update).toHaveBeenCalledWith('todo-1', true))

    await userEvent.click(screen.getAllByRole('button', { name: '삭제' })[0])
    await waitFor(() => expect(todoApi.remove).toHaveBeenCalled())
  })
})
