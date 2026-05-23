import clsx from 'clsx'

/**
 * Horizontal scroll area with hidden scrollbar
 */
export default function ScrollArea({ children, className }) {
  return (
    <div
      className={clsx(
        'overflow-x-auto scrollbar-none -mx-4 px-4',
        className,
      )}
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
    >
      <div className="flex gap-4 w-max pb-2">{children}</div>
    </div>
  )
}
