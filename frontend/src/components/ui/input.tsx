import type { InputHTMLAttributes } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  hasError?: boolean
}

export function Input({ className = '', hasError = false, ...props }: InputProps) {
  return (
    <input
      className={`input-base ${hasError ? 'input-error' : ''} ${className}`.trim()}
      {...props}
    />
  )
}
