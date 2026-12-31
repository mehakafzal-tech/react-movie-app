'use client'

import Link from 'next/link'
import { useFavourites } from '../context/FavouritesContext'
import MovieCard from './MovieCard'

export default function FavouritesContent() {
  const { favourites, ready } = useFavourites()
  if (!ready) return <p role="status" className="mt-6 text-muted">Loading favourites...</p>
  return (
    <>
      {favourites.length === 0 ? (
        <div className="surface-panel mt-6 max-w-xl">
          <p className="text-muted">You have no favourites yet. Add a movie from Home to see it here.</p>
          <Link href="/" className="action-secondary mt-4">Browse movies</Link>
        </div>
      ) : (
        <ul className="movie-grid mt-6">
          {favourites.map(movie => <MovieCard key={movie.imdbID} movie={movie} />)}
        </ul>
      )}
    </>
  )
}
