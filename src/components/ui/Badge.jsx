import clsx from 'clsx'

const variants = {
  default:  'bg-surface-600 text-neutral-200',
  brand:    'bg-brand-500/20 text-brand-400 border border-brand-500/30',
  success:  'bg-green-500/20 text-green-400 border border-green-500/30',
  warning:  'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
  error:    'bg-red-500/20 text-red-400 border border-red-500/30',
  info:     'bg-blue-500/20 text-blue-400 border border-blue-500/30',
  genre:    'bg-surface-700 text-neutral-300 hover:bg-surface-600 cursor-pointer transition-colors',
}

/**
 * Badge / chip component
 */
export default function Badge({ variant = 'default', className, children, ...props }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium',
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
