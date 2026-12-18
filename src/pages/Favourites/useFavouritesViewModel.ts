import { useCallback, useEffect, useState } from 'react'
import type { Movie } from '../../types/Movie'
import { useAuth } from '../../context/AuthContext'
import { deleteFavourite, loadFavourites } from './FavouritesModel'

export function useFavouritesViewModel() {
  const { user } = useAuth()
  const userId = user?.uid
  const [favourites, setFavourites] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadMovies = useCallback(async () => {
    if (!userId) {
      setFavourites([])
      setError(null)
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const movies = await loadFavourites(userId)
      setFavourites(movies)
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : 'Could not load favourite movies.',
      )
    } finally {
      setLoading(false)
    }
  }, [userId])

  const removeMovie = useCallback(async (imdbID: string) => {
    if (!userId) {
      setError('Sign in to remove a favourite movie.')
      return
    }

    setError(null)

    try {
      await deleteFavourite(userId, imdbID)
      setFavourites((currentFavourites) =>
        currentFavourites.filter((movie) => movie.imdbID !== imdbID),
      )
    } catch (removeError) {
      setError(
        removeError instanceof Error
          ? removeError.message
          : 'Could not remove the favourite movie.',
      )
    }
  }, [userId])

  useEffect(() => {
    void loadMovies()
  }, [loadMovies])

  return { favourites, loading, error, loadMovies, removeMovie }
}
