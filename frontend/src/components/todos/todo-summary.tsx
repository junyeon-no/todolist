type TodoSummaryProps = {
  totalCount: number
  completedCount: number
}

export function TodoSummary({ totalCount, completedCount }: TodoSummaryProps) {
  return (
    <div className="panel-card flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm text-neutral-300">
      <div className="font-medium text-neutral-100">오늘의 할 일</div>
      <div className="text-sm text-neutral-500">
        전체 <span className="font-medium text-neutral-100">{totalCount}</span>개 / 완료{' '}
        <span className="font-medium text-success-500">{completedCount}</span>개
      </div>
    </div>
  )
}
