import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectRatingForMovie } from '../../store/ratingsSlice'
import QuickRating from './QuickRating'
import { formatVotes } from '../../utils/movieUtils'
import clsx from 'clsx'

/**
 * Rating-focused card — used on the "Rate Movies" section of HomePage
 * Poster + title + genre + community rating + YOUR interactive rating
 */
export default function RatingCard({ movie }) {
  const userRating = useSelector(selectRatingForMovie(movie.id))

  return (
    <article className="bg-surface-800 border border-surface-700 rounded-2xl overflow-hidden hover:border-brand-500/40 transition-all duration-300 hover:shadow-glow group">
      <div className="flex gap-4 p-4">
        {/* Poster */}
        <Link
          to={`/movie/${movie.id}`}
          className="flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-xl"
          aria-label={`View ${movie.title}`}
        >
          <div className="w-16 h-24 rounded-xl overflow-hidden">
            <img
              src={movie.poster}
              alt={`${movie.title} poster`}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                e.target.src = `https://placehold.co/64x96/1a1a24/f5a623?text=?`
              }}
            />
          </div>
        </Link>

        {/* Info */}
        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <Link
              to={`/movie/${movie.id}`}
              className="font-semibold text-neutral-100 hover:text-brand-400 transition-colors text-sm leading-tight line-clamp-2"
            >
              {movie.title}
            </Link>
            <p className="text-xs text-neutral-500 mt-0.5">
              {movie.year} · {movie.genres[0]}
            </p>

            {/* Community rating */}
            <div className="flex items-center gap-1.5 mt-2">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-brand-500" aria-hidden="true">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span className="text-xs font-bold text-brand-400">{movie.rating}</span>
              <span className="text-xs text-neutral-600">({formatVotes(movie.votes)})</span>
            </div>
          </div>

          {/* User rating section */}
          <div className="mt-3">
            <p className="text-xs text-neutral-500 mb-1.5">
              {userRating ? 'Your rating:' : 'Rate this:'}
            </p>
            <QuickRating movieId={movie.id} />
          </div>
        </div>

        {/* Rated badge */}
        {userRating && (
          <div className="flex-shrink-0 flex flex-col items-center justify-center">
            <div className="w-10 h-10 rounded-full bg-brand-500/20 border border-brand-500/40 flex items-center justify-center">
              <span className="text-brand-400 font-bold text-sm">{userRating}</span>
            </div>
            <span className="text-2xs text-neutral-600 mt-1">rated</span>
          </div>
        )}
      </div>
    </article>
  )
}
