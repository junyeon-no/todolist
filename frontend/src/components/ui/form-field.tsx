import type { PropsWithChildren } from 'react'

type FormFieldProps = PropsWithChildren<{
  label: string
  htmlFor: string
  error?: string
  hint?: string
}>

export function FormField({ label, htmlFor, error, hint, children }: FormFieldProps) {
  return (
    <label className="block" htmlFor={htmlFor}>
      <span className="mb-1 block text-sm font-medium text-neutral-300">{label}</span>
      {children}
      {error ? (
        <span aria-live="polite" className="mt-1 block text-xs text-error-500">
          {error}
        </span>
      ) : null}
      {!error && hint ? <span className="mt-1 block text-xs text-neutral-500">{hint}</span> : null}
    </label>
  )
}
