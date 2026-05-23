import { useState, useMemo } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Helmet } from 'react-helmet-async'
import { getMovie, getRelated, formatRuntime, formatVotes } from '../utils/movieUtils'
import { useWatchlist } from '../hooks/useWatchlist'
import { useFavorite } from '../hooks/useFavorite'
import { useShare } from '../hooks/useShare'
import { addReview, selectReviewsForMovie } from '../store/reviewsSlice'
import { selectRatingForMovie } from '../store/ratingsSlice'
import StarRating from '../components/movie/StarRating'
import ReviewCard from '../components/movie/ReviewCard'
import MovieCard from '../components/movie/MovieCard'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Tabs from '../components/ui/Tabs'
import toast from 'react-hot-toast'
import clsx from 'clsx'

// Simulated current user
const CURRENT_USER = 'You'

export default function MovieDetailPage() {
  const { id } = useParams()
  const movie = useMemo(() => getMovie(id), [id])

  if (!movie) return <Navigate to="/404" replace />

  return <MovieDetail movie={movie} />
}

function MovieDetail({ movie }) {
  const dispatch = useDispatch()
  const { isInWatchlist, toggle: toggleWatchlist } = useWatchlist(movie.id)
  const { isFavorite, toggle: toggleFavorite } = useFavorite(movie.id)
  const { share } = useShare()
  const reviews = useSelector(selectReviewsForMovie(movie.id))
  const userRating = useSelector(selectRatingForMovie(movie.id))
  const related = useMemo(() => getRelated(movie.id), [movie.id])

  const [reviewBody, setReviewBody] = useState('')
  const [reviewRating, setReviewRating] = useState(userRating ?? 7)
  const [submitting, setSubmitting] = useState(false)

  // Rating breakdown
  const ratingBreakdown = useMemo(() => {
    const counts = Array(10).fill(0)
    reviews.forEach((r) => { if (r.rating >= 1 && r.rating <= 10) counts[r.rating - 1]++ })
    const max = Math.max(...counts, 1)
    return counts.map((c, i) => ({ star: i + 1, count: c, pct: Math.round((c / max) * 100) }))
  }, [reviews])

  function handleSubmitReview(e) {
    e.preventDefault()
    if (reviewBody.trim().length < 20) {
      toast.error('Review must be at least 20 characters')
      return
    }
    setSubmitting(true)
    const review = {
      id: `review-${Date.now()}`,
      author: CURRENT_USER,
      rating: reviewRating,
      body: reviewBody.trim(),
      createdAt: new Date().toISOString(),
    }
    dispatch(addReview({ movieId: movie.id, review }))
    toast.success('Review submitted!')
    setReviewBody('')
    setSubmitting(false)
  }

  // JSON-LD Movie schema
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Movie',
    name: movie.title,
    dateCreated: String(movie.year),
    director: { '@type': 'Person', name: movie.director },
    description: movie.overview,
    image: movie.poster,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: movie.rating,
      bestRating: 10,
      ratingCount: movie.votes,
    },
  }

  const movieTabs = [
    {
      id: 'overview',
      label: 'Overview',
      content: (
        <div className="animate-fade-in">
          <p className="text-neutral-300 leading-relaxed mb-6 max-w-3xl">{movie.overview}</p>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div>
              <dt className="text-neutral-500 mb-1">Director</dt>
              <dd className="text-neutral-200 font-semibold text-base">{movie.director}</dd>
            </div>
            <div>
              <dt className="text-neutral-500 mb-1">Language</dt>
              <dd className="text-neutral-200 font-semibold text-base">{movie.language}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-neutral-500 mb-1">Cast</dt>
              <dd className="text-neutral-200 text-base">{movie.cast.join(', ')}</dd>
            </div>
          </dl>
        </div>
      )
    },
    {
      id: 'reviews',
      label: `Reviews (${reviews.length})`,
      content: (
        <div className="animate-fade-in">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-lg font-semibold text-neutral-100">User Reviews</h3>
              {reviews.length > 0 ? (
                <div className="flex flex-col gap-4">
                  {reviews.map((review) => (
                    <ReviewCard
                      key={review.id}
                      review={review}
                      movieId={movie.id}
                      isOwn={review.author === CURRENT_USER}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-neutral-500 bg-surface-800/50 rounded-2xl border border-dashed border-surface-700">
                  <p className="text-4xl mb-3" aria-hidden="true">✍️</p>
                  <p>No reviews yet. Be the first to review this film!</p>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-surface-800 border border-surface-700 rounded-2xl p-6">
                <h3 className="text-sm font-semibold text-neutral-300 mb-4">Rating Breakdown</h3>                <div className="flex flex-col gap-1.5">
                  {[...ratingBreakdown].reverse().map(({ star, count, pct }) => (
                    <div key={star} className="flex items-center gap-3 text-xs">
                      <span className="w-4 text-right text-neutral-400">{star}</span>
                      <StarIconTiny />
                      <div className="flex-1 bg-surface-700 rounded-full h-2 overflow-hidden">
                        <div
                          className="h-full bg-brand-500 rounded-full transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-4 text-neutral-500">{count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-800 border border-surface-700 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-neutral-100 mb-4">Write a Review</h3>
            <form onSubmit={handleSubmitReview} noValidate>
              <div className="mb-4">
                <label className="text-sm font-medium text-neutral-300 mb-2 block">Rate this film</label>
                <div className="flex flex-wrap gap-1">
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setReviewRating(v)}
                      className={clsx(
                        'w-8 h-8 rounded-lg text-xs font-bold transition-all duration-150',
                        reviewRating >= v ? 'bg-brand-500 text-surface-950 shadow-glow-sm' : 'bg-surface-700 text-neutral-400 hover:bg-surface-600'
                      )}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mb-4">
                <textarea
                  value={reviewBody}
                  onChange={(e) => setReviewBody(e.target.value)}
                  placeholder="Share your thoughts about this film…"
                  rows={4}
                  className="w-full bg-surface-700 border border-surface-600 rounded-xl px-4 py-3 text-sm text-neutral-100 focus:ring-2 focus:ring-brand-500 outline-none resize-none transition-colors"
                />
              </div>
              <Button type="submit" variant="primary" loading={submitting} disabled={reviewBody.trim().length < 20}>
                Submit Review
              </Button>
            </form>
          </div>
        </div>
      )
    },
    {
      id: 'related',
      label: 'More Like This',
      content: (
        <div className="animate-fade-in">
          {related.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {related.map((m) => (
                <MovieCard key={m.id} movie={m} className="w-full" />
              ))}
            </div>
          ) : (
            <p className="text-neutral-500 text-sm text-center py-12">No related movies found.</p>
          )}
        </div>
      )
    }
  ]

  return (
    <>
      <Helmet>
        <title>{movie.title + ' (' + movie.year + ') — CineVault'}</title>
        <meta name="description" content={movie.overview} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      {/* Backdrop */}
      <div className="relative h-72 sm:h-96 overflow-hidden">
        <img
          src={movie.backdrop}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-top"
          onError={(e) => { e.target.style.display = 'none' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface-950/60 to-surface-950" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10 pb-16">
        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          {/* Poster */}
          <aside className="flex-shrink-0 w-48 sm:w-56 mx-auto lg:mx-0" aria-label="Movie poster">
            <img
              src={movie.poster}
              alt={`${movie.title} movie poster`}
              className="w-full rounded-2xl shadow-card border border-surface-700"
              onError={(e) => {
                e.target.src = `https://placehold.co/224x336/1a1a24/f5a623?text=${encodeURIComponent(movie.title)}`
              }}
            />
          </aside>

          {/* Main info */}
          <div className="flex-1 min-w-0">
            {/* Genres */}
            <div className="flex flex-wrap gap-2 mb-3">
              {movie.genres.map((g) => (
                <Link key={g} to={`/browse?genres=${g}`}>
                  <Badge variant="brand">{g}</Badge>
                </Link>
              ))}
            </div>

            {/* Title */}
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-neutral-100 mb-1">
              {movie.title}
            </h1>

            {/* Tagline */}
            {movie.tagline && (
              <p className="text-neutral-400 italic mb-4">"{movie.tagline}"</p>
            )}

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-400 mb-6">
              <div className="flex items-center gap-1.5">
                <StarIconSm />
                <span className="text-brand-400 font-bold text-lg">{movie.rating}</span>
                <span className="text-neutral-500">/ 10</span>
              </div>
              <span className="w-1.5 h-1.5 rounded-full bg-surface-700 hidden sm:block" />
              <span>{formatVotes(movie.votes)} votes</span>
              <span className="w-1.5 h-1.5 rounded-full bg-surface-700 hidden sm:block" />
              <span>{movie.year}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-surface-700 hidden sm:block" />
              <span>{formatRuntime(movie.runtime)}</span>
            </div>

            {/* Action bar */}
            <div className="flex flex-wrap gap-3" role="group" aria-label="Movie actions">
              <Button
                variant="primary"
                onClick={() => window.open(movie.trailerUrl, '_blank', 'noopener,noreferrer')}
                aria-label={`Play trailer for ${movie.title}`}
              >
                <PlayIcon /> Play Trailer
              </Button>

              <Button
                variant={isInWatchlist ? 'secondary' : 'outline'}
                onClick={toggleWatchlist}
                aria-pressed={isInWatchlist}
              >
                <BookmarkIcon filled={isInWatchlist} />
                {isInWatchlist ? 'In Watchlist' : 'Watchlist'}
              </Button>

              <Button
                variant="ghost"
                onClick={toggleFavorite}
                aria-pressed={isFavorite}
                className={clsx(isFavorite ? 'text-red-400 border-red-400/30' : 'border-surface-600', 'border')}
              >
                <HeartIcon filled={isFavorite} />
                {isFavorite ? 'Favorited' : 'Favorite'}
              </Button>

              <Button
                variant="ghost"
                className="border border-surface-600"
                onClick={() => share({
                  title: movie.title,
                  text: `Check out ${movie.title} on CineVault`,
                  url: window.location.href,
                })}
              >
                <ShareIcon /> Share
              </Button>
            </div>
          </div>
        </div>

        {/* ── PROMINENT RATING PANEL ── main feature ── */}
        <section
          aria-label="Rate this movie"
          className="bg-gradient-to-r from-surface-800 to-surface-700 border border-brand-500/30 rounded-2xl p-6 shadow-glow-sm"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            {/* Left: prompt */}
            <div className="flex-1">
              <h2 className="text-lg font-display font-bold text-neutral-100 mb-1">
                {userRating ? '✅ You rated this film' : '⭐ How would you rate this film?'}
              </h2>
              <p className="text-sm text-neutral-400">
                {userRating
                  ? `Your rating: ${userRating}/10 — click a star to change it`
                  : 'Click a star to rate · Your rating is saved automatically'}
              </p>
            </div>

            {/* Right: big star rating */}
            <div className="flex flex-col items-start sm:items-end gap-2">
              <StarRating movieId={movie.id} size="lg" showLabel={false} />
              {userRating && (
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 bg-brand-500/20 border border-brand-500/40 rounded-full px-3 py-1">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-brand-500" aria-hidden="true">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    <span className="text-brand-400 font-bold text-sm">{userRating} / 10</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Tabbed Content */}
        <Tabs tabs={movieTabs} defaultTab="overview" />
      </div>
    </>
  )
}

function StarIconSm() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-brand-500" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
}
function StarIconTiny() {
  return <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" className="text-brand-500 flex-shrink-0" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
}
function PlayIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3" /></svg>
}
function BookmarkIcon({ filled }) {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" /></svg>
}
function HeartIcon({ filled }) {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>
}
function ShareIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" /></svg>
}
