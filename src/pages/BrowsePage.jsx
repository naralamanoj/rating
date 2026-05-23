import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { searchMovies } from '../utils/movieUtils'
import { genres as allGenres, sortOptions } from '../data/movies'
import MovieCard from '../components/movie/MovieCard'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Input from '../components/ui/Input'
import clsx from 'clsx'

export default function BrowsePage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const [query, setQuery] = useState(searchParams.get('q') ?? '')
  const [activeGenres, setActiveGenres] = useState(() => {
    const g = searchParams.get('genres')
    return g ? g.split(',') : []
  })
  const [sort, setSort] = useState(searchParams.get('sort') ?? 'rating-desc')
  const [filtersOpen, setFiltersOpen] = useState(false)

  // Sync URL params
  useEffect(() => {
    const params = {}
    if (query) params.q = query
    if (activeGenres.length) params.genres = activeGenres.join(',')
    if (sort !== 'rating-desc') params.sort = sort
    setSearchParams(params, { replace: true })
  }, [query, activeGenres, sort, setSearchParams])

  const results = useMemo(
    () => searchMovies({ query, genres: activeGenres, sort }),
    [query, activeGenres, sort],
  )

  function toggleGenre(genre) {
    setActiveGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre],
    )
  }

  function clearFilters() {
    setQuery('')
    setActiveGenres([])
    setSort('rating-desc')
  }

  const hasFilters = query || activeGenres.length > 0 || sort !== 'rating-desc'

  return (
    <>
      <Helmet>
        <title>{(query ? 'Results for "' + query + '"' : 'Browse Movies') + ' — CineVault'}</title>
        <meta name="description" content="Search and filter thousands of movies by genre, rating, and more." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="font-display text-3xl font-bold text-neutral-100 mb-8">
          {query ? (
            <>Search results for <span className="text-brand-500">"{query}"</span></>
          ) : (
            'Browse Movies'
          )}
        </h1>

        {/* Search + controls bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          {/* Search input */}
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none">
              <SearchIcon />
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, director, or cast…"
              aria-label="Search movies"
              className="w-full bg-surface-800 border border-surface-600 rounded-xl pl-9 pr-4 py-2.5 text-sm text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort movies"
            className="bg-surface-800 border border-surface-600 rounded-xl px-4 py-2.5 text-sm text-neutral-100 focus:outline-none focus:ring-2 focus:ring-brand-500 cursor-pointer"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>

          {/* Filter toggle (mobile) */}
          <Button
            variant="secondary"
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="sm:hidden"
            aria-expanded={filtersOpen}
          >
            <FilterIcon />
            Filters
            {activeGenres.length > 0 && (
              <span className="ml-1 bg-brand-500 text-surface-950 text-2xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {activeGenres.length}
              </span>
            )}
          </Button>
        </div>

        {/* Genre filters */}
        <div className={clsx('mb-6', !filtersOpen && 'hidden sm:block')}>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by genre">
            {allGenres.map((genre) => (
              <button
                key={genre}
                onClick={() => toggleGenre(genre)}
                aria-pressed={activeGenres.includes(genre)}
                className={clsx(
                  'px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
                  activeGenres.includes(genre)
                    ? 'bg-brand-500 text-surface-950 shadow-glow-sm'
                    : 'bg-surface-700 text-neutral-300 hover:bg-surface-600',
                )}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        {/* Active filters + clear */}
        {hasFilters && (
          <div className="flex items-center gap-3 mb-6 flex-wrap">
            <span className="text-sm text-neutral-400">
              {results.length} result{results.length !== 1 ? 's' : ''}
            </span>
            {activeGenres.map((g) => (
              <Badge
                key={g}
                variant="brand"
                className="cursor-pointer"
                onClick={() => toggleGenre(g)}
                role="button"
                aria-label={`Remove ${g} filter`}
              >
                {g} ×
              </Badge>
            ))}
            <button
              onClick={clearFilters}
              className="text-xs text-neutral-500 hover:text-error transition-colors"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Results grid */}
        {results.length > 0 ? (
          <section aria-label="Movie results">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {results.map((movie) => (
                <MovieCard key={movie.id} movie={movie} className="w-full" />
              ))}
            </div>
          </section>
        ) : (
          <EmptyState onClear={clearFilters} />
        )}
      </div>
    </>
  )
}

function EmptyState({ onClear }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
      <div className="text-6xl mb-4" aria-hidden="true">🎬</div>
      <h2 className="text-xl font-semibold text-neutral-300 mb-2">No movies found</h2>
      <p className="text-neutral-500 text-sm mb-6 max-w-sm">
        Try adjusting your search or filters to find what you're looking for.
      </p>
      <Button variant="secondary" onClick={onClear}>Clear filters</Button>
    </div>
  )
}

function SearchIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
}
function FilterIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" /></svg>
}
