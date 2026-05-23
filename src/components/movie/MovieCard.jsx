import { Link } from 'react-router-dom'
import clsx from 'clsx'
import { useSelector } from 'react-redux'
import { useWatchlist } from '../../hooks/useWatchlist'
import { useFavorite } from '../../hooks/useFavorite'
import { formatVotes } from '../../utils/movieUtils'
import QuickRating from './QuickRating'
import { selectRatingForMovie } from '../../store/ratingsSlice'

/**
 * Movie poster card with hover overlay
 * Used in carousels and grids
 */
export default function MovieCard({ movie, className }) {
  const { isInWatchlist, toggle: toggleWatchlist } = useWatchlist(movie.id)
  const { isFavorite, toggle: toggleFavorite } = useFavorite(movie.id)
  const userRating = useSelector(selectRatingForMovie(movie.id))

  return (
    <article
      className={clsx(
        'group relative flex-shrink-0 w-40 rounded-xl overflow-hidden bg-surface-800 shadow-card transition-transform duration-300 hover:-translate-y-1 hover:shadow-glow',
        className,
      )}
    >
      {/* Poster */}
      <Link to={`/movie/${movie.id}`} aria-label={`View details for ${movie.title}`}>
        <div className="aspect-poster relative overflow-hidden">
          <img
            src={movie.poster}
            alt={`${movie.title} movie poster`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              e.target.src = `https://placehold.co/200x300/1a1a24/f5a623?text=${encodeURIComponent(movie.title)}`
            }}
          />

          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-card-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Hover info */}
          <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <p className="text-white text-xs font-semibold leading-tight line-clamp-1 mb-1">{movie.title}</p>
            <div className="flex items-center gap-1.5 mb-2">
              <StarIcon />
              <span className="text-brand-400 text-xs font-bold">{movie.rating}</span>
              <span className="text-neutral-400 text-2xs">({formatVotes(movie.votes)})</span>
            </div>
            {/* Quick inline rating */}
            <QuickRating movieId={movie.id} />
          </div>

          {/* Rated badge — always visible when rated */}
          {userRating && (
            <div className="absolute top-2 left-2 bg-brand-500 text-surface-950 text-2xs font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-glow-sm">
              {userRating}
            </div>
          )}        </div>
      </Link>

      {/* Quick action buttons */}
      <div className="absolute top-2 right-2 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <ActionButton
          onClick={(e) => { e.preventDefault(); toggleWatchlist() }}
          active={isInWatchlist}
          label={isInWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
          activeClass="text-brand-400"
        >
          <BookmarkIcon filled={isInWatchlist} />
        </ActionButton>
        <ActionButton
          onClick={(e) => { e.preventDefault(); toggleFavorite() }}
          active={isFavorite}
          label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          activeClass="text-red-400"
        >
          <HeartIcon filled={isFavorite} />
        </ActionButton>
      </div>

      {/* Title below poster */}
      <div className="p-2">
        <Link to={`/movie/${movie.id}`} className="hover:text-brand-400 transition-colors">
          <p className="text-xs font-medium text-neutral-200 line-clamp-1">{movie.title}</p>
        </Link>
        <p className="text-2xs text-neutral-500 mt-0.5">{movie.year}</p>
      </div>
    </article>
  )
}

function ActionButton({ onClick, active, label, activeClass, children }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className={clsx(
        'w-7 h-7 flex items-center justify-center rounded-lg bg-surface-900/80 backdrop-blur-sm transition-colors',
        'hover:bg-surface-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
        active ? activeClass : 'text-neutral-300',
      )}
    >
      {children}
    </button>
  )
}

function StarIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" className="text-brand-500" aria-hidden="true">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}

function BookmarkIcon({ filled }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
    </svg>
  )
}

function HeartIcon({ filled }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
    </svg>
  )
}


