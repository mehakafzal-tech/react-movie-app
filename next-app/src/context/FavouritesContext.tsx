'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { Movie } from '../types/Movie'

const STORAGE_KEY = 'movie-website-favourites'

type FavouritesContextValue = {
  favourites: Movie[]
  ready: boolean
  storageError: string | null
  toggleFavourite: (movie: Movie) => void
}

const FavouritesContext = createContext<FavouritesContextValue | undefined>(undefined)

function readFavourites(): Movie[] {
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) return []
  const data: unknown = JSON.parse(raw)
  if (!Array.isArray(data)) return []
  const unique = new Map<string, Movie>()
  for (const item of data) {
    if (item && typeof item === 'object' &&
      ['Title', 'Year', 'imdbID', 'Type', 'Poster'].every(
        key => typeof item[key] === 'string',
      ) && item.imdbID) {
      unique.set(item.imdbID, item as Movie)
    }
  }
  return [...unique.values()]
}

export function FavouritesProvider({ children }: { children: ReactNode }) {
  const [favourites, setFavourites] = useState<Movie[]>([])
  const [ready, setReady] = useState(false)
  const [storageError, setStorageError] = useState<string | null>(null)

  useEffect(() => {
    function restore() {
      try {
        setFavourites(readFavourites())
        setStorageError(null)
      } catch {
        setStorageError('Saved favourites could not be read from this browser.')
      }
      setReady(true)
    }
    function onStorage(event: StorageEvent) {
      if (event.key === STORAGE_KEY || event.key === null) restore()
    }
    restore()
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  function toggleFavourite(movie: Movie) {
    if (!ready) return
    const next = favourites.some(item => item.imdbID === movie.imdbID)
      ? favourites.filter(item => item.imdbID !== movie.imdbID)
      : [...favourites, movie]
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      setFavourites(next)
      setStorageError(null)
    } catch {
      setStorageError('Could not save favourites in this browser. Check your storage settings.')
    }
  }

  return (
    <FavouritesContext.Provider value={{ favourites, ready, storageError, toggleFavourite }}>
      {storageError && <p role="alert" className="mx-auto mt-3 max-w-7xl px-4 text-error sm:px-8">{storageError}</p>}
      {children}
    </FavouritesContext.Provider>
  )
}

export function useFavourites() {
  const context = useContext(FavouritesContext)
  if (!context) throw new Error('useFavourites requires FavouritesProvider.')
  return context
}
