import { Link } from 'react-router-dom'
import { useWatchlist } from '../../hooks/useWatchlist'
import { useFavorite } from '../../hooks/useFavorite'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { formatRuntime, formatVotes } from '../../utils/movieUtils'

/**
 * Featured film hero section with backdrop
 */
export default function Hero({ movie }) {
  const { isInWatchlist, toggle: toggleWatchlist } = useWatchlist(movie.id)
  const { isFavorite, toggle: toggleFavorite }     = useFavorite(movie.id)

  return (
    <section
      className="relative min-h-[85vh] flex items-end overflow-hidden"
      aria-label={`Featured film: ${movie.title}`}
    >
      {/* Backdrop image */}
      <div className="absolute inset-0">
        <img
          src={movie.backdrop}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center"
          onError={(e) => {
            e.target.style.display = 'none'
          }}
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-950 via-surface-950/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-32 w-full">
        <div className="max-w-2xl animate-fade-in">
          {/* Genres */}
          <div className="flex flex-wrap gap-2 mb-4" aria-label="Genres">
            {movie.genres.map((g) => (
              <Badge key={g} variant="brand">{g}</Badge>
            ))}
          </div>

          {/* Title */}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-3">
            {movie.title}
          </h1>

          {/* Tagline */}
          {movie.tagline && (
            <p className="text-lg text-neutral-300 italic mb-4">"{movie.tagline}"</p>
          )}

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 mb-5 text-sm text-neutral-400">
            <div className="flex items-center gap-1.5">
              <StarIcon />
              <span className="text-brand-400 font-bold text-base">{movie.rating}</span>
              <span className="text-neutral-500">/ 10</span>
              <span className="text-neutral-600">({formatVotes(movie.votes)} votes)</span>
            </div>
            <span>{movie.year}</span>
            <span>{formatRuntime(movie.runtime)}</span>
            <span>{movie.language}</span>
          </div>

          {/* Overview */}
          <p className="text-neutral-300 text-base leading-relaxed mb-8 line-clamp-3 max-w-xl">
            {movie.overview}
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-3">
            <Button
              as={Link}
              variant="primary"
              size="lg"
              onClick={() => window.open(movie.trailerUrl, '_blank', 'noopener,noreferrer')}
              aria-label={`Play trailer for ${movie.title}`}
            >
              <PlayIcon />
              Play Trailer
            </Button>

            <Button
              variant="secondary"
              size="lg"
              onClick={toggleWatchlist}
              aria-pressed={isInWatchlist}
              aria-label={isInWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
            >
              <BookmarkIcon filled={isInWatchlist} />
              {isInWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
            </Button>

            <Button
              variant="ghost"
              size="lg"
              onClick={toggleFavorite}
              aria-pressed={isFavorite}
              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              className={isFavorite ? 'text-red-400' : ''}
            >
              <HeartIcon filled={isFavorite} />
              {isFavorite ? 'Favorited' : 'Favorite'}
            </Button>

            <Button
              as={Link}
              to={`/movie/${movie.id}`}
              variant="outline"
              size="lg"
            >
              More Info
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

function StarIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-brand-500" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
}
function PlayIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"/></svg>
}
function BookmarkIcon({ filled }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></svg>
}
function HeartIcon({ filled }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
}
