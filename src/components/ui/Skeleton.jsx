import clsx from 'clsx'

/**
 * Skeleton loading placeholder
 */
export default function Skeleton({ className, ...props }) {
  return (
    <div
      className={clsx(
        'bg-gradient-to-r from-surface-700 via-surface-600 to-surface-700 bg-[length:200%_100%] animate-shimmer rounded-lg',
        className,
      )}
      aria-hidden="true"
      {...props}
    />
  )
}

export function MovieCardSkeleton() {
  return (
    <div className="flex-shrink-0 w-40">
      <Skeleton className="aspect-poster w-full rounded-xl" />
      <Skeleton className="mt-2 h-4 w-3/4" />
      <Skeleton className="mt-1 h-3 w-1/2" />
    </div>
  )
}
