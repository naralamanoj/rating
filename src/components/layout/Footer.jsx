import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-surface-900 border-t border-surface-800 mt-20" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-3">
              <span className="font-display font-bold text-lg text-neutral-100">
                Cine<span className="text-brand-500">Vault</span>
              </span>
            </Link>
            <p className="text-sm text-neutral-500 leading-relaxed">
              Your personal vault for discovering, rating, and reviewing the world's greatest films.
            </p>
          </div>

          {/* Discover */}
          <nav aria-label="Discover links">
            <h3 className="text-sm font-semibold text-neutral-300 mb-3">Discover</h3>
            <ul className="flex flex-col gap-2" role="list">
              {[
                { to: '/browse', label: 'Browse Movies' },
                { to: '/browse?sort=rating-desc', label: 'Top Rated' },
                { to: '/browse?sort=year-desc', label: 'New Releases' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-neutral-500 hover:text-neutral-200 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* My Lists */}
          <nav aria-label="My lists links">
            <h3 className="text-sm font-semibold text-neutral-300 mb-3">My Lists</h3>
            <ul className="flex flex-col gap-2" role="list">
              {[
                { to: '/watchlist', label: 'Watchlist' },
                { to: '/favorites', label: 'Favorites' },
                { to: '/profile', label: 'My Profile' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-neutral-500 hover:text-neutral-200 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* About */}
          <div>
            <h3 className="text-sm font-semibold text-neutral-300 mb-3">About</h3>
            <p className="text-sm text-neutral-500 leading-relaxed">
              CineVault is a capstone project demonstrating a production-grade movie platform.
              {/* TODO: Add real links when deployed */}
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-surface-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-neutral-600">
            © {new Date().getFullYear()} CineVault. Built as a capstone project.
          </p>
          <p className="text-xs text-neutral-600">
            Movie data for demonstration purposes only.
          </p>
        </div>
      </div>
    </footer>
  )
}
