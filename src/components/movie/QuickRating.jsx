import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setRating, clearRating, selectRatingForMovie } from '../../store/ratingsSlice'
import toast from 'react-hot-toast'
import clsx from 'clsx'

/**
 * Compact inline star rating — used on cards and lists
 * Shows 5 half-stars visually but stores 1–10 internally
 */
export default function QuickRating({ movieId, onRate }) {
  const dispatch    = useDispatch()
  const saved       = useSelector(selectRatingForMovie(movieId))
  const [hovered, setHovered] = useState(null)

  const display = hovered ?? saved ?? 0

  function handleRate(value) {
    if (saved === value) {
      dispatch(clearRating(movieId))
      toast('Rating removed', { icon: '🗑️' })
    } else {
      dispatch(setRating({ movieId, rating: value }))
      toast.success(`Rated ${value}/10 ⭐`)
      onRate?.()
    }
  }

  return (
    <div
      className="flex items-center gap-0.5"
      role="radiogroup"
      aria-label="Quick rate this movie 1 to 10"
      onMouseLeave={() => setHovered(null)}
    >
      {Array.from({ length: 10 }, (_, i) => i + 1).map((v) => (
        <button
          key={v}
          role="radio"
          aria-checked={saved === v}
          aria-label={`${v} out of 10`}
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleRate(v) }}
          onMouseEnter={() => setHovered(v)}
          className={clsx(
            'transition-transform duration-75 hover:scale-125 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-500 rounded',
          )}
        >
          <svg
            width="14" height="14" viewBox="0 0 24 24"
            fill={v <= display ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth={v <= display ? 0 : 1.5}
            className={clsx(
              'transition-colors duration-75',
              v <= display ? 'text-brand-500' : 'text-surface-500',
            )}
            aria-hidden="true"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </button>
      ))}
      {saved && (
        <span className="ml-1.5 text-xs font-bold text-brand-400">{saved}/10</span>
      )}
    </div>
  )
}
