'use client'

import { useFavourites } from '../context/FavouritesContext'
import type { Movie } from '../types/Movie'

export default function FavouriteButton({ movie }: { movie: Movie }) {
  const { favourites, ready, toggleFavourite } = useFavourites()
  const added = favourites.some(item => item.imdbID === movie.imdbID)
  return (
    <button
      type="button"
      disabled={!ready}
      aria-pressed={added}
      aria-label={added ? `Remove ${movie.Title} from favourites` : `Add ${movie.Title} to favourites`}
      onClick={() => toggleFavourite(movie)}
      className="action-secondary mt-auto w-full px-2 text-center text-xs sm:w-auto sm:px-4 sm:text-sm"
    >
      {added ? 'Remove from favourites' : 'Add to favourites'}
    </button>
  )
}
