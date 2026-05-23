import { movies } from '../data/movies'

/** Get a single movie by id */
export function getMovie(id) {
  return movies.find((m) => m.id === id) ?? null
}

/** Trending movies */
export function trending() {
  return movies.filter((m) => m.trending)
}

/** Top-rated movies sorted by rating desc */
export function topRated() {
  return movies.filter((m) => m.topRated).sort((a, b) => b.rating - a.rating)
}

/** Newest releases sorted by year desc */
export function newest() {
  return [...movies].sort((a, b) => b.year - a.year).slice(0, 8)
}

/** Critically acclaimed */
export function criticallyAcclaimed() {
  return movies.filter((m) => m.criticallyAcclaimed)
}

/** Featured movie (hero) */
export function getFeatured() {
  return movies.find((m) => m.featured) ?? movies[0]
}

/** Related movies — same genre, excluding current */
export function getRelated(movieId, limit = 6) {
  const movie = getMovie(movieId)
  if (!movie) return []
  return movies
    .filter((m) => m.id !== movieId && m.genres.some((g) => movie.genres.includes(g)))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit)
}

/** Search + filter + sort */
export function searchMovies({ query = '', genres: filterGenres = [], sort = 'rating-desc' }) {
  let results = [...movies]

  if (query.trim()) {
    const q = query.toLowerCase()
    results = results.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.director.toLowerCase().includes(q) ||
        m.cast.some((c) => c.toLowerCase().includes(q)) ||
        m.overview.toLowerCase().includes(q),
    )
  }

  if (filterGenres.length > 0) {
    results = results.filter((m) => filterGenres.every((g) => m.genres.includes(g)))
  }

  const [field, dir] = sort.split('-')
  results.sort((a, b) => {
    let av = a[field]
    let bv = b[field]
    if (typeof av === 'string') av = av.toLowerCase()
    if (typeof bv === 'string') bv = bv.toLowerCase()
    if (av < bv) return dir === 'asc' ? -1 : 1
    if (av > bv) return dir === 'asc' ? 1 : -1
    return 0
  })

  return results
}

/** Format vote count: 1_842_000 → "1.8M" */
export function formatVotes(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`
  return String(n)
}

/** Format runtime: 169 → "2h 49m" */
export function formatRuntime(minutes) {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return h > 0 ? `${h}h ${m}m` : `${m}m`
}
