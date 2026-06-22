import { Button } from '../ui/button'

type AppHeaderProps = {
  email: string
  onLogout: () => void
}

export function AppHeader({ email, onLogout }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-800 bg-neutral-950/95 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/80">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div>
          <div className="text-base font-semibold tracking-tight text-neutral-100">TodoList</div>
          <div className="text-xs text-neutral-500">나만의 할 일을 간단하게 관리하세요</div>
        </div>
        <div className="flex items-center gap-3 text-sm text-neutral-300">
          <span className="hidden sm:inline text-neutral-300">{email}</span>
          <Button type="button" variant="secondary" onClick={onLogout}>
            로그아웃
          </Button>
        </div>
      </div>
    </header>
  )
}
