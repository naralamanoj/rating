import { useDispatch, useSelector } from 'react-redux'
import { toggleWatchlist, selectIsInWatchlist } from '../store/watchlistSlice'
import toast from 'react-hot-toast'
import { getMovie } from '../utils/movieUtils'

export function useWatchlist(movieId) {
  const dispatch = useDispatch()
  const isInWatchlist = useSelector(selectIsInWatchlist(movieId))

  function toggle() {
    dispatch(toggleWatchlist(movieId))
    const movie = getMovie(movieId)
    if (isInWatchlist) {
      toast(`Removed "${movie?.title}" from watchlist`, { icon: '🗑️' })
    } else {
      toast.success(`Added "${movie?.title}" to watchlist`)
    }
  }

  return { isInWatchlist, toggle }
}
