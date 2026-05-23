import { useMemo } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Hero from '../components/movie/Hero'
import MovieRow from '../components/movie/MovieRow'
import RatingCard from '../components/movie/RatingCard'
import { getFeatured, trending, topRated, newest, criticallyAcclaimed } from '../utils/movieUtils'
import { movies } from '../data/movies'
import { selectAllRatings } from '../store/ratingsSlice'

export default function HomePage() {
  const featured          = useMemo(() => getFeatured(), [])
  const trendingMovies    = useMemo(() => trending(), [])
  const topRatedMovies    = useMemo(() => topRated(), [])
  const newestMovies      = useMemo(() => newest(), [])
  const acclaimedMovies   = useMemo(() => criticallyAcclaimed(), [])
  const allRatings        = useSelector(selectAllRatings)

  // Split movies: unrated first, then rated — so users always see something to rate
  const ratingList = useMemo(() => {
    const unrated = movies.filter((m) => !allRatings[m.id])
    const rated   = movies.filter((m) =>  allRatings[m.id])
    return [...unrated, ...rated]
  }, [allRatings])

  const ratedCount = Object.keys(allRatings).length
  const totalCount = movies.length

  return (
    <>
      <Helmet>
        <title>CineVault — Discover & Review Movies</title>
        <meta name="description" content="Discover, rate, and review the world's greatest films on CineVault." />
      </Helmet>

      {/* Hero */}
      <Hero movie={featured} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-16">

        {/* ── RATE MOVIES SECTION ── primary feature ── */}
        <section aria-label="Rate movies">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl" aria-hidden="true">⭐</span>
                <h2 className="text-2xl font-display font-bold text-neutral-100">Rate Movies</h2>
              </div>
              <p className="text-neutral-500 text-sm">
                Hover over the stars to rate · Your ratings are saved automatically
              </p>
            </div>

            {/* Progress */}
            <div className="flex flex-col items-start sm:items-end gap-1.5 flex-shrink-0">
              <p className="text-sm text-neutral-400">
                <span className="text-brand-400 font-bold">{ratedCount}</span>
                <span className="text-neutral-600"> / {totalCount} rated</span>
              </p>
              <div className="w-40 h-2 bg-surface-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-brand-600 to-brand-400 rounded-full transition-all duration-500"
                  style={{ width: `${(ratedCount / totalCount) * 100}%` }}
                  role="progressbar"
                  aria-valuenow={ratedCount}
                  aria-valuemin={0}
                  aria-valuemax={totalCount}
                  aria-label={`${ratedCount} of ${totalCount} movies rated`}
                />
              </div>
            </div>
          </div>

          {/* Rating grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ratingList.map((movie) => (
              <RatingCard key={movie.id} movie={movie} />
            ))}
          </div>

          {/* CTA to browse for more */}
          <div className="mt-6 text-center">
            <Link
              to="/browse"
              className="inline-flex items-center gap-2 text-sm text-brand-400 hover:text-brand-300 transition-colors"
            >
              Browse all movies
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </section>

        {/* ── MOVIE ROWS ── */}
        <MovieRow
          title="🔥 Trending Now"
          movies={trendingMovies}
          viewAllLink="/browse?sort=votes-desc"
        />
        <MovieRow
          title="🏆 Top Rated"
          movies={topRatedMovies}
          viewAllLink="/browse?sort=rating-desc"
        />
        <MovieRow
          title="🆕 New Releases"
          movies={newestMovies}
          viewAllLink="/browse?sort=year-desc"
        />
        <MovieRow
          title="🎖️ Critically Acclaimed"
          movies={acclaimedMovies}
          viewAllLink="/browse"
        />
      </div>
    </>
  )
}
