/**
 * Time formatting utilities
 */

/** Returns a human-readable "time ago" string */
export function timeAgo(dateString) {
  const date = new Date(dateString)
  const now = new Date()
  const seconds = Math.floor((now - date) / 1000)

  const intervals = [
    { label: 'year',   seconds: 31_536_000 },
    { label: 'month',  seconds: 2_592_000 },
    { label: 'week',   seconds: 604_800 },
    { label: 'day',    seconds: 86_400 },
    { label: 'hour',   seconds: 3_600 },
    { label: 'minute', seconds: 60 },
  ]

  for (const { label, seconds: s } of intervals) {
    const count = Math.floor(seconds / s)
    if (count >= 1) {
      return `${count} ${label}${count !== 1 ? 's' : ''} ago`
    }
  }

  return 'just now'
}

/** Format a date to "May 23, 2026" */
export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
