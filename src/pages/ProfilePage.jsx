import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Helmet } from 'react-helmet-async'
import { selectWatchlistIds, selectWatchlistCount } from '../store/watchlistSlice'
import { selectFavoriteIds, selectFavoritesCount } from '../store/favoritesSlice'
import { selectAllRatings, selectRatingsCount, selectAverageRating } from '../store/ratingsSlice'
import { selectAllReviews, selectTotalReviewCount } from '../store/reviewsSlice'
import { getMovie } from '../utils/movieUtils'
import { timeAgo } from '../utils/timeUtils'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Tabs from '../components/ui/Tabs'
import Modal from '../components/ui/Modal'
import Input from '../components/ui/Input'
import toast from 'react-hot-toast'

const LS_PROFILE_KEY = 'cinevault_profile'

function loadProfile() {
  try {
    const raw = localStorage.getItem(LS_PROFILE_KEY)
    return raw
      ? JSON.parse(raw)
      : {
          name:   'CineVault User',
          handle: '@cinevault_user',
          joined: '2024-01-15T00:00:00Z',
          bio:    'Passionate cinephile. Lover of slow burns, neon noir, and animated masterpieces.',
        }
  } catch {
    return {
      name:   'CineVault User',
      handle: '@cinevault_user',
      joined: '2024-01-15T00:00:00Z',
      bio:    'Passionate cinephile.',
    }
  }
}

function saveProfile(profile) {
  try { localStorage.setItem(LS_PROFILE_KEY, JSON.stringify(profile)) } catch { /* ignore */ }
}

export default function ProfilePage() {
  const [user, setUser] = useState(loadProfile)

  const watchlistCount = useSelector(selectWatchlistCount)
  const favoritesCount = useSelector(selectFavoritesCount)
  const ratingsCount   = useSelector(selectRatingsCount)
  const avgRating      = useSelector(selectAverageRating)
  const reviewCount    = useSelector(selectTotalReviewCount)
  const allRatings     = useSelector(selectAllRatings)
  const allReviews     = useSelector(selectAllReviews)

  const [editOpen, setEditOpen] = useState(false)
  const [editName, setEditName] = useState('')
  const [editBio,  setEditBio]  = useState('')

  function openEdit() {
    setEditName(user.name)
    setEditBio(user.bio)
    setEditOpen(true)
  }

  function handleSaveProfile() {
    const updated = { ...user, name: editName.trim() || user.name, bio: editBio.trim() }
    setUser(updated)
    saveProfile(updated)
    toast.success('Profile updated!')
    setEditOpen(false)
  }

  // Recent activity: last 5 rated movies
  const recentRatings = useMemo(() => {
    return Object.entries(allRatings)
      .map(([id, rating]) => ({ movie: getMovie(id), rating }))
      .filter((r) => r.movie != null)
      .slice(0, 5)
  }, [allRatings])

  // Recent reviews — flatten all, sort newest first
  const recentReviews = useMemo(() => {
    return Object.entries(allReviews)
      .flatMap(([movieId, reviews]) =>
        reviews.map((r) => ({ ...r, movie: getMovie(movieId) })),
      )
      .filter((r) => r.movie != null)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 3)
  }, [allReviews])

  const stats = [
    { label: 'Reviews',    value: reviewCount,                    icon: '✍️' },
    { label: 'Ratings',    value: ratingsCount,                   icon: '⭐' },
    { label: 'Watchlist',  value: watchlistCount,                 icon: '🎬' },
    { label: 'Favorites',  value: favoritesCount,                 icon: '❤️' },
    { label: 'Avg Rating', value: avgRating ? `${avgRating}/10` : '—', icon: '📊' },
  ]

  // Avatar initial — safe fallback
  const avatarInitial = user?.name?.trim()?.[0]?.toUpperCase() ?? '?'

  const overviewContent = (
    <div className="space-y-8 animate-fade-in">
      {/* Stats */}
      <section aria-label="Activity statistics">
        <h3 className="text-lg font-semibold text-neutral-200 mb-4">Stats</h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {stats.map(({ label, value, icon }) => (
            <div
              key={label}
              className="bg-surface-800 border border-surface-700 rounded-xl p-4 text-center hover:border-surface-500 transition-colors"
            >
              <div className="text-2xl mb-1" aria-hidden="true">{icon}</div>
              <div className="text-xl font-bold text-neutral-100">{value}</div>
              <div className="text-xs text-neutral-500 mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* My Lists */}
      <section aria-label="My lists shortcuts">
        <h3 className="text-lg font-semibold text-neutral-200 mb-4">My Lists</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link
            to="/watchlist"
            className="bg-surface-800 border border-surface-700 hover:border-brand-500/50 rounded-xl p-5 flex items-center gap-4 transition-colors group"
          >
            <span className="text-3xl" aria-hidden="true">🎬</span>
            <div>
              <p className="font-semibold text-neutral-200 group-hover:text-brand-400 transition-colors">Watchlist</p>
              <p className="text-sm text-neutral-500">{watchlistCount} movies</p>
            </div>
          </Link>
          <Link
            to="/favorites"
            className="bg-surface-800 border border-surface-700 hover:border-brand-500/50 rounded-xl p-5 flex items-center gap-4 transition-colors group"
          >
            <span className="text-3xl" aria-hidden="true">❤️</span>
            <div>
              <p className="font-semibold text-neutral-200 group-hover:text-brand-400 transition-colors">Favorites</p>
              <p className="text-sm text-neutral-500">{favoritesCount} movies</p>
            </div>
          </Link>
        </div>
      </section>
    </div>
  )

  const activityContent = (
    <div className="space-y-8 animate-fade-in">
      {/* Recent ratings */}
      <section aria-label="Recent ratings">
        <h3 className="text-lg font-semibold text-neutral-200 mb-4">Recent Ratings</h3>
        {recentRatings.length > 0 ? (
          <div className="bg-surface-800 border border-surface-700 rounded-2xl overflow-hidden">
            {recentRatings.map(({ movie, rating }, i) => (
              <div
                key={movie.id}
                className={`flex items-center gap-4 p-4 ${i < recentRatings.length - 1 ? 'border-b border-surface-700' : ''}`}
              >
                <img
                  src={movie.poster}
                  alt={`${movie.title} poster`}
                  className="w-10 h-14 object-cover rounded-lg flex-shrink-0"
                  onError={(e) => { e.target.src = 'https://placehold.co/40x56/1a1a24/f5a623?text=?' }}
                />
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/movie/${movie.id}`}
                    className="text-sm font-medium text-neutral-200 hover:text-brand-400 transition-colors line-clamp-1"
                  >
                    {movie.title}
                  </Link>
                  <p className="text-xs text-neutral-500">{movie.year}</p>
                </div>
                <div className="flex items-center gap-1">
                  <StarIcon />
                  <span className="text-sm font-bold text-brand-400">{rating}/10</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center py-12 text-neutral-500 text-sm border border-dashed border-surface-700 rounded-2xl">
            You haven't rated any movies yet.
          </p>
        )}
      </section>

      {/* Recent reviews */}
      <section aria-label="Recent reviews">
        <h3 className="text-lg font-semibold text-neutral-200 mb-4">Recent Reviews</h3>
        {recentReviews.length > 0 ? (
          <div className="flex flex-col gap-3">
            {recentReviews.map((review) => (
              <div
                key={review.id}
                className="bg-surface-800 border border-surface-700 rounded-xl p-4"
              >
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <Link
                    to={`/movie/${review.movie.id}`}
                    className="text-sm font-semibold text-neutral-200 hover:text-brand-400 transition-colors"
                  >
                    {review.movie.title}
                  </Link>
                  <Badge variant="brand">{review.rating}/10</Badge>
                  <span className="text-xs text-neutral-600 ml-auto">{timeAgo(review.createdAt)}</span>
                </div>
                <p className="text-sm text-neutral-400 line-clamp-2">{review.body}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center py-12 text-neutral-500 text-sm border border-dashed border-surface-700 rounded-2xl">
            You haven't written any reviews yet.
          </p>
        )}
      </section>
    </div>
  )

  const profileTabs = [
    { id: 'overview', label: 'Overview', content: overviewContent },
    { id: 'activity', label: 'Activity',  content: activityContent },
  ]

  return (
    <>
      <Helmet>
        <title>My Profile — CineVault</title>
        <meta name="description" content="Your CineVault profile, stats, and activity." />
      </Helmet>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="sr-only">My Profile</h1>

        {/* Profile card */}
        <section
          className="bg-surface-800 border border-surface-700 rounded-2xl p-6 mb-10 flex flex-col sm:flex-row items-center sm:items-start gap-6"
          aria-label="Profile information"
        >
          {/* Avatar */}
          <div
            className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-surface-950 font-bold text-3xl flex-shrink-0"
            aria-hidden="true"
          >
            {avatarInitial}
          </div>

          <div className="text-center sm:text-left flex-1 min-w-0">
            <h2 className="text-xl font-bold text-neutral-100 mb-0.5">{user.name}</h2>
            <p className="text-neutral-500 text-sm mb-3">{user.handle}</p>
            {user.bio && (
              <p className="text-neutral-300 text-sm leading-relaxed max-w-xl">{user.bio}</p>
            )}
            <p className="text-neutral-600 text-xs mt-3">
              Member since{' '}
              {new Date(user.joined).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
              })}
            </p>
          </div>

          <div className="sm:ml-auto">
            <Button variant="secondary" size="sm" onClick={openEdit}>
              Edit Profile
            </Button>
          </div>
        </section>

        {/* Tabs */}
        <Tabs tabs={profileTabs} />

        {/* Edit Profile Modal */}
        <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Edit Profile">
          <div className="space-y-5">
            <Input
              label="Display Name"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="Your name"
            />
            <div className="flex flex-col gap-1.5">
              <label htmlFor="edit-bio" className="text-sm font-medium text-neutral-300">
                Bio
              </label>
              <textarea
                id="edit-bio"
                value={editBio}
                onChange={(e) => setEditBio(e.target.value)}
                rows={4}
                className="w-full bg-surface-700 border border-surface-600 rounded-xl px-4 py-2.5 text-sm text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none transition-colors"
                placeholder="Tell us about your movie taste…"
              />
            </div>
            <div className="flex gap-3 justify-end pt-2">
              <Button variant="secondary" onClick={() => setEditOpen(false)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={handleSaveProfile}
                disabled={!editName.trim()}
              >
                Save Changes
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </>
  )
}

function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-brand-500" aria-hidden="true">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}
