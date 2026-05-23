import { forwardRef } from 'react'
import clsx from 'clsx'

const variants = {
  primary:   'bg-brand-500 hover:bg-brand-400 text-surface-950 font-semibold shadow-glow-sm hover:shadow-glow',
  secondary: 'bg-surface-700 hover:bg-surface-600 text-neutral-100 border border-surface-500',
  ghost:     'bg-transparent hover:bg-surface-700 text-neutral-200',
  danger:    'bg-error hover:bg-red-600 text-white font-semibold',
  outline:   'bg-transparent border border-brand-500 text-brand-400 hover:bg-brand-500 hover:text-surface-950',
}

const sizes = {
  xs: 'px-2.5 py-1 text-xs rounded-lg gap-1',
  sm: 'px-3 py-1.5 text-sm rounded-lg gap-1.5',
  md: 'px-4 py-2 text-sm rounded-xl gap-2',
  lg: 'px-6 py-3 text-base rounded-xl gap-2',
  xl: 'px-8 py-4 text-lg rounded-2xl gap-3',
}

/**
 * Reusable Button primitive
 * @param {object} props
 * @param {'primary'|'secondary'|'ghost'|'danger'|'outline'} props.variant
 * @param {'xs'|'sm'|'md'|'lg'|'xl'} props.size
 * @param {boolean} props.loading
 * @param {boolean} props.iconOnly - removes padding for icon-only buttons
 */
const Button = forwardRef(function Button(
  {
    as: Component = 'button',
    variant = 'primary',
    size = 'md',
    loading = false,
    iconOnly = false,
    className,
    children,
    disabled,
    ...props
  },
  ref,
) {
  return (
    <Component
      ref={ref}
      disabled={disabled || loading}
      className={clsx(
        'inline-flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-950 disabled:opacity-50 disabled:cursor-not-allowed select-none',
        variants[variant],
        iconOnly ? 'p-2 rounded-xl' : sizes[size],
        className,
      )}
      {...props}
    >
      {loading ? (
        <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" aria-hidden="true" />
      ) : (
        children
      )}
    </Component>
  )
})

export default Button
