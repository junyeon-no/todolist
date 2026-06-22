import type { Todo } from '../../types'
import { TodoItem } from './todo-item'

type TodoListProps = {
  items: Todo[]
  disabledTodoId?: string | null
  onToggle: (todo: Todo) => void
  onDelete: (todo: Todo) => void
}

export function TodoList({
  items,
  disabledTodoId = null,
  onToggle,
  onDelete,
}: TodoListProps) {
  return (
    <ul className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900">
      {items.map((todo) => (
        <TodoItem
          disabled={disabledTodoId === todo.id}
          key={todo.id}
          onDelete={onDelete}
          onToggle={onToggle}
          todo={todo}
        />
      ))}
    </ul>
  )
}
