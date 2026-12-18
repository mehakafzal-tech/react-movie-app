import { useEffect, useState } from 'react'
import type { HomeViewModel } from '../../types/Home'
import type { Movie } from '../../types/Movie'
import { getMovies, initialMovies, saveMovieAsFavourite } from './HomeModel'

export function useHomeViewModel(): HomeViewModel {
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState<Awaited<ReturnType<typeof getMovies>>>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [favouriteIds, setFavouriteIds] = useState<string[]>([])
  const [savingFavouriteIds, setSavingFavouriteIds] = useState<string[]>([])

  useEffect(() => {
    let isActive = true

    setLoading(true)
    setError(null)

    void initialMovies()
      .then((initialMovieResults) => {
        if (isActive) {
          setMovies(initialMovieResults)
        }
      })
      .catch((initialLoadError: unknown) => {
        if (isActive) {
          setError(
            initialLoadError instanceof Error
              ? initialLoadError.message
              : 'Something went wrong while loading movies. Please try again.',
          )
        }
      })
      .finally(() => {
        if (isActive) {
          setLoading(false)
        }
      })

    return () => {
      isActive = false
    }
  }, [])

  async function handleHome() {
    setQuery('')
    setMovies([])
    setLoading(true)
    setError(null)

    try {
      const initialMovieResults = await initialMovies()
      setMovies(initialMovieResults)
    } catch (initialLoadError) {
      setError(
        initialLoadError instanceof Error
          ? initialLoadError.message
          : 'Something went wrong while loading movies. Please try again.',
      )
    } finally {
      setLoading(false)
    }
  }

  async function handleSearch() {
    setLoading(true)
    setError(null)

    try {
      const movieResults = await getMovies(query)
      setMovies(movieResults)
    } catch (searchError) {
      setError(
        searchError instanceof Error
          ? searchError.message
          : 'Something went wrong while searching for movies. Please try again.',
      )
    } finally {
      setLoading(false)
    }
  }

  async function handleAddFavourite(movie: Movie, userId: string) {
    if (favouriteIds.includes(movie.imdbID)) return

    setSavingFavouriteIds((currentIds) => [...currentIds, movie.imdbID])
    setError(null)

    try {
      await saveMovieAsFavourite(userId, movie)
      setFavouriteIds((currentIds) => [...currentIds, movie.imdbID])
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : 'Could not add the movie to favourites. Please try again.',
      )
    } finally {
      setSavingFavouriteIds((currentIds) =>
        currentIds.filter((id) => id !== movie.imdbID),
      )
    }
  }

  return {
    query,
    setQuery,
    movies,
    loading,
    error,
    favouriteIds,
    savingFavouriteIds,
    handleHome,
    handleSearch,
    handleAddFavourite,
  }
}
