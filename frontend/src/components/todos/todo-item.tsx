import type { Todo } from '../../types'
import { Button } from '../ui/button'

type TodoItemProps = {
  todo: Todo
  disabled?: boolean
  onToggle: (todo: Todo) => void
  onDelete: (todo: Todo) => void
}

export function TodoItem({ todo, disabled = false, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className="flex flex-col gap-3 border-b border-neutral-800 px-4 py-3 transition-colors hover:bg-neutral-850 last:border-b-0 sm:flex-row sm:items-start sm:justify-between">
      <label className="flex min-w-0 items-start gap-3">
        <input
          checked={todo.isCompleted}
          className="mt-0.5 h-4 w-4 rounded border-neutral-700 bg-neutral-950 text-success-500 focus:ring-success-500"
          disabled={disabled}
          onChange={() => onToggle(todo)}
          type="checkbox"
        />
        <span
          className={`break-words text-sm leading-6 ${
            todo.isCompleted ? 'text-neutral-500 line-through' : 'text-neutral-100'
          }`}
        >
          {todo.title}
        </span>
      </label>
      <Button
        className="sm:shrink-0"
        disabled={disabled}
        onClick={() => onDelete(todo)}
        type="button"
        variant="danger"
      >
        삭제
      </Button>
    </li>
  )
}
