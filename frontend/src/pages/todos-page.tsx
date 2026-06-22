import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppHeader } from '../components/app/app-header'
import { TodoEmptyState } from '../components/todos/todo-empty-state'
import { TodoList } from '../components/todos/todo-list'
import { TodoSummary } from '../components/todos/todo-summary'
import { Button } from '../components/ui/button'
import { InlineMessage } from '../components/ui/inline-message'
import { Input } from '../components/ui/input'
import { PanelCard } from '../components/ui/panel-card'
import { useAuth } from '../hooks/use-auth'
import { ApiError, todoApi } from '../lib/api'
import type { Todo } from '../types'

export function TodosPage() {
  const navigate = useNavigate()
  const { logout, user } = useAuth()
  const [items, setItems] = useState<Todo[]>([])
  const [title, setTitle] = useState('')
  const [pageError, setPageError] = useState('')
  const [inputError, setInputError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isCreating, setIsCreating] = useState(false)
  const [busyTodoId, setBusyTodoId] = useState<string | null>(null)

  async function loadTodos() {
    setIsLoading(true)
    setPageError('')

    try {
      const result = await todoApi.list()
      setItems(result.items)
    } catch (error) {
      if (error instanceof ApiError) {
        setPageError(error.message)
      } else {
        setPageError('목록을 불러오지 못했습니다.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    void loadTodos()
  }, [])

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setInputError('')
    setPageError('')

    if (!title.trim()) {
      setInputError('title은 공백일 수 없습니다.')
      return
    }

    setIsCreating(true)

    try {
      const result = await todoApi.create(title)
      setItems((current) => [result.item, ...current])
      setTitle('')
    } catch (error) {
      if (error instanceof ApiError) {
        setInputError(error.message)
      } else {
        setInputError('할 일을 추가하지 못했습니다.')
      }
    } finally {
      setIsCreating(false)
    }
  }

  async function handleToggle(todo: Todo) {
    setPageError('')
    setBusyTodoId(todo.id)

    try {
      const result = await todoApi.update(todo.id, !todo.isCompleted)
      setItems((current) =>
        current.map((item) => (item.id === todo.id ? result.item : item)),
      )
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        setPageError('이미 삭제되었거나 접근할 수 없는 할 일입니다. 목록을 새로고침했습니다.')
        await loadTodos()
      } else if (error instanceof ApiError) {
        setPageError(error.message)
      } else {
        setPageError('완료 상태를 변경하지 못했습니다.')
      }
    } finally {
      setBusyTodoId(null)
    }
  }

  async function handleDelete(todo: Todo) {
    setPageError('')
    setBusyTodoId(todo.id)

    try {
      await todoApi.remove(todo.id)
      setItems((current) => current.filter((item) => item.id !== todo.id))
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        setPageError('이미 삭제되었거나 접근할 수 없는 할 일입니다. 목록을 새로고침했습니다.')
        await loadTodos()
      } else if (error instanceof ApiError) {
        setPageError(error.message)
      } else {
        setPageError('할 일을 삭제하지 못했습니다.')
      }
    } finally {
      setBusyTodoId(null)
    }
  }

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  const completedCount = items.filter((item) => item.isCompleted).length

  return (
    <div className="app-shell">
      <AppHeader email={user?.email ?? ''} onLogout={handleLogout} />
      <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="space-y-4">
          <PanelCard
            as="form"
            className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start"
            onSubmit={handleCreate}
          >
            <div className="min-w-0 flex-1">
              <Input
                aria-label="새 할 일"
                hasError={Boolean(inputError)}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="새 할 일을 입력하세요"
                value={title}
              />
              {inputError ? (
                <p aria-live="polite" className="mt-1 text-xs text-error-500">
                  {inputError}
                </p>
              ) : null}
            </div>
            <Button className="sm:shrink-0" disabled={isCreating} type="submit">
              {isCreating ? '추가 중...' : '추가'}
            </Button>
          </PanelCard>

          <InlineMessage message={pageError} />

          {isLoading ? (
            <PanelCard className="px-6 py-12 text-center text-sm text-neutral-500">
              할 일 목록을 불러오는 중입니다...
            </PanelCard>
          ) : items.length === 0 ? (
            <TodoEmptyState />
          ) : (
            <div className="space-y-4">
              <TodoSummary completedCount={completedCount} totalCount={items.length} />
              <TodoList
                disabledTodoId={busyTodoId}
                items={items}
                onDelete={handleDelete}
                onToggle={handleToggle}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
