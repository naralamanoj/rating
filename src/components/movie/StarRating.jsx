import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setRating, clearRating, selectRatingForMovie } from '../../store/ratingsSlice'
import toast from 'react-hot-toast'
import clsx from 'clsx'

/**
 * Interactive 1–10 star rating component
 * Fully accessible: radiogroup + radio ARIA roles, keyboard operable
 */
export default function StarRating({ movieId, size = 'md', showLabel = true }) {
  const dispatch = useDispatch()
  const savedRating = useSelector(selectRatingForMovie(movieId))
  const [hovered, setHovered] = useState(null)

  const display = hovered ?? savedRating ?? 0

  const starSizes = { sm: 16, md: 24, lg: 32 }
  const starSize  = starSizes[size]

  function handleRate(value) {
    if (savedRating === value) {
      dispatch(clearRating(movieId))
      toast('Rating cleared', { icon: '🗑️' })
    } else {
      dispatch(setRating({ movieId, rating: value }))
      toast.success(`You rated this ${value}/10`)
    }
  }

  function handleKeyDown(e, value) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleRate(value)
    }
  }

  return (
    <div className="flex flex-col gap-2">
      {showLabel && (
        <p className="text-sm text-neutral-400">
          {savedRating
            ? `Your rating: ${savedRating}/10`
            : 'Rate this film'}
        </p>
      )}
      <div
        role="radiogroup"
        aria-label="Rate this movie from 1 to 10"
        className="flex gap-0.5"
        onMouseLeave={() => setHovered(null)}
      >
        {Array.from({ length: 10 }, (_, i) => i + 1).map((value) => {
          const filled = value <= display
          const isSelected = value === savedRating

          return (
            <button
              key={value}
              role="radio"
              aria-checked={isSelected}
              aria-label={`${value} star${value !== 1 ? 's' : ''}`}
              tabIndex={0}
              onClick={() => handleRate(value)}
              onMouseEnter={() => setHovered(value)}
              onKeyDown={(e) => handleKeyDown(e, value)}
              className={clsx(
                'transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded',
                'hover:scale-110 active:scale-95',
              )}
            >
              <StarIcon
                size={starSize}
                filled={filled}
                className={clsx(
                  'transition-colors duration-100',
                  filled ? 'text-brand-500' : 'text-surface-600',
                )}
              />
            </button>
          )
        })}
      </div>
      {savedRating && (
        <button
          onClick={() => {
            dispatch(clearRating(movieId))
            toast('Rating cleared', { icon: '🗑️' })
          }}
          className="text-xs text-neutral-500 hover:text-error transition-colors text-left"
        >
          Clear rating
        </button>
      )}
    </div>
  )
}

function StarIcon({ size, filled, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={filled ? 0 : 1.5}
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}
