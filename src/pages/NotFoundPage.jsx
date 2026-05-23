import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Button from '../components/ui/Button'

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>404 — Page Not Found | CineVault</title>
      </Helmet>

      <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center animate-fade-in">
        {/* Film strip decoration */}
        <div className="text-8xl mb-6" aria-hidden="true">🎞️</div>

        <h1 className="font-display text-6xl font-bold text-brand-500 mb-2">404</h1>
        <h2 className="text-2xl font-semibold text-neutral-200 mb-3">Scene Not Found</h2>
        <p className="text-neutral-500 max-w-md mb-8 leading-relaxed">
          Looks like this reel got lost in the vault. The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="flex flex-wrap gap-3 justify-center">
          <Button as={Link} to="/" variant="primary" size="lg">
            Back to Home
          </Button>
          <Button as={Link} to="/browse" variant="secondary" size="lg">
            Browse Movies
          </Button>
        </div>
      </div>
    </>
  )
}
