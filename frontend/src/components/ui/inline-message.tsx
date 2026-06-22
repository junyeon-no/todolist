type InlineMessageProps = {
  message: string
  tone?: 'error' | 'success'
}

export function InlineMessage({ message, tone = 'error' }: InlineMessageProps) {
  if (!message) {
    return null
  }

  const toneClass =
    tone === 'success'
      ? 'border-success-500/30 bg-success-900 text-success-500'
      : 'border-error-500/30 bg-error-900 text-error-500'

  return (
    <div
      aria-live="polite"
      className={`rounded-md border px-3 py-2 text-sm leading-6 ${toneClass}`}
    >
      {message}
    </div>
  )
}
