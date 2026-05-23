import { useRef } from 'react'
import { Link } from 'react-router-dom'
import MovieCard from './MovieCard'
import Button from '../ui/Button'

/**
 * Horizontally scrollable movie carousel row
 */
export default function MovieRow({ title, movies, viewAllLink }) {
  const scrollRef = useRef(null)

  function scroll(dir) {
    const el = scrollRef.current
    if (!el) return
    el.scrollBy({ left: dir * 320, behavior: 'smooth' })
  }

  if (!movies?.length) return null

  return (
    <section aria-label={title} className="relative">
      {/* Row header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-display font-semibold text-neutral-100">{title}</h2>
        <div className="flex items-center gap-2">
          {viewAllLink && (
            <Link
              to={viewAllLink}
              className="text-sm text-brand-400 hover:text-brand-300 transition-colors"
            >
              View all
            </Link>
          )}
          <div className="flex gap-1" aria-label="Scroll controls">
            <Button
              variant="ghost"
              iconOnly
              onClick={() => scroll(-1)}
              aria-label="Scroll left"
              className="text-neutral-400 hover:text-neutral-100 hidden sm:flex"
            >
              <ChevronLeft />
            </Button>
            <Button
              variant="ghost"
              iconOnly
              onClick={() => scroll(1)}
              aria-label="Scroll right"
              className="text-neutral-400 hover:text-neutral-100 hidden sm:flex"
            >
              <ChevronRight />
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll container */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-2"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        role="list"
      >
        {movies.map((movie) => (
          <div key={movie.id} role="listitem">
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </section>
  )
}

function ChevronLeft() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  )
}

function ChevronRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M9 18l6-6-6-6" />
    </svg>
  )
}
