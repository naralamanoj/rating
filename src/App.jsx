import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import Layout from './components/layout/Layout'
import HomePage        from './pages/HomePage'
import BrowsePage      from './pages/BrowsePage'
import MovieDetailPage from './pages/MovieDetailPage'
import WatchlistPage   from './pages/WatchlistPage'
import FavoritesPage   from './pages/FavoritesPage'
import ProfilePage     from './pages/ProfilePage'
import NotFoundPage    from './pages/NotFoundPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true,          element: <HomePage /> },
      { path: 'browse',       element: <BrowsePage /> },
      { path: 'movie/:id',    element: <MovieDetailPage /> },
      { path: 'watchlist',    element: <WatchlistPage /> },
      { path: 'favorites',    element: <FavoritesPage /> },
      { path: 'profile',      element: <ProfilePage /> },
      { path: '404',          element: <NotFoundPage /> },
      { path: '*',            element: <NotFoundPage /> },
    ],
  },
])

export default function App() {
  return (
    <HelmetProvider>
      <RouterProvider router={router} />
    </HelmetProvider>
  )
}
