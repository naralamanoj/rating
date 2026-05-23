import { useDispatch, useSelector } from 'react-redux'
import { toggleFavorite, selectIsFavorite } from '../store/favoritesSlice'
import toast from 'react-hot-toast'
import { getMovie } from '../utils/movieUtils'

export function useFavorite(movieId) {
  const dispatch = useDispatch()
  const isFavorite = useSelector(selectIsFavorite(movieId))

  function toggle() {
    dispatch(toggleFavorite(movieId))
    const movie = getMovie(movieId)
    if (isFavorite) {
      toast(`Removed "${movie?.title}" from favorites`, { icon: '💔' })
    } else {
      toast.success(`Added "${movie?.title}" to favorites ❤️`)
    }
  }

  return { isFavorite, toggle }
}
