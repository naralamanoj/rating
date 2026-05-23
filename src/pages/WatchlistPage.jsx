import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Helmet } from 'react-helmet-async'
import { selectWatchlistIds } from '../store/watchlistSlice'
import { getMovie } from '../utils/movieUtils'
import MovieCard from '../components/movie/MovieCard'
import Button from '../components/ui/Button'

export default function WatchlistPage() {
  const ids    = useSelector(selectWatchlistIds)
  const movies = useMemo(() => ids.map(getMovie).filter(Boolean), [ids])

  return (
    <>
      <Helmet>
        <title>My Watchlist — CineVault</title>
        <meta name="description" content="Your personal watchlist of movies to watch." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold text-neutral-100">My Watchlist</h1>
            <p className="text-neutral-500 mt-1">
              {movies.length} movie{movies.length !== 1 ? 's' : ''} saved
            </p>
          </div>
        </div>

        {movies.length > 0 ? (
          <section aria-label="Watchlist movies">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} className="w-full" />
              ))}
            </div>
          </section>
        ) : (
          <EmptyState />
        )}
      </div>
    </>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
      <div className="text-6xl mb-4" aria-hidden="true">🎬</div>
      <h2 className="text-xl font-semibold text-neutral-300 mb-2">Your watchlist is empty</h2>
      <p className="text-neutral-500 text-sm mb-6 max-w-sm">
        Browse movies and click the bookmark icon to add them to your watchlist.
      </p>
      <Button as={Link} to="/browse" variant="primary">
        Browse Movies
      </Button>
    </div>
  )
}
