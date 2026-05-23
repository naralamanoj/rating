import { forwardRef } from 'react'
import clsx from 'clsx'

/**
 * Reusable Input primitive
 */
const Input = forwardRef(function Input(
  { label, error, hint, icon: Icon, className, id, ...props },
  ref,
) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-neutral-300">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none">
            <Icon size={16} aria-hidden="true" />
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          className={clsx(
            'w-full bg-surface-800 border rounded-xl px-4 py-2.5 text-sm text-neutral-100 placeholder:text-neutral-500 transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            error ? 'border-error' : 'border-surface-600 hover:border-surface-500',
            Icon && 'pl-9',
            className,
          )}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
          {...props}
        />
      </div>
      {error && (
        <p id={`${inputId}-error`} className="text-xs text-error" role="alert">
          {error}
        </p>
      )}
      {hint && !error && (
        <p id={`${inputId}-hint`} className="text-xs text-neutral-500">
          {hint}
        </p>
      )}
    </div>
  )
})

export default Input
