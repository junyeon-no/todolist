export function TodoEmptyState() {
  return (
    <div className="panel-card flex min-h-[280px] flex-col items-center justify-center gap-3 px-6 py-12 text-center">
      <div className="rounded-full border border-brand-500/20 bg-brand-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-brand-400">
        Empty
      </div>
      <h2 className="text-lg font-semibold text-neutral-100 md:text-xl">
        아직 등록된 할 일이 없습니다.
      </h2>
      <p className="max-w-sm text-sm leading-6 text-neutral-500">
        첫 번째 할 일을 추가하고 오늘 처리할 작업을 한눈에 정리해보세요.
      </p>
    </div>
  )
}
