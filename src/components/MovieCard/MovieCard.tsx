import type { MovieCardProps } from '../../types/Components'
import './MovieCard.css'

function MovieCard({ movie, onRemove, onAdd, isAdded = false, isSaving = false }: MovieCardProps) {
  return (
    <li className="movie-card">
      <div className="movie-card__poster-frame">
        {movie.Poster !== 'N/A' ? (
          <img
            className="movie-card__poster"
            src={movie.Poster}
            alt={`${movie.Title} poster`}
            loading="lazy"
          />
        ) : (
          <div className="movie-card__poster-placeholder">No poster available</div>
        )}
      </div>
      <div className="movie-card__content">
        <h2 className="movie-card__title">{movie.Title}</h2>
        <p className="movie-card__details">
          <span>{movie.Year}</span>
          <span className="movie-card__separator" aria-hidden="true">
            ·
          </span>
          <span className="movie-card__type">{movie.Type}</span>
        </p>
        <button
          className="movie-card__favourite"
          type="button"
          aria-label={
            onRemove
              ? `Remove ${movie.Title} from favourites`
              : isAdded
                ? `${movie.Title} is in favourites`
                : `Add ${movie.Title} to favourites`
          }
          onClick={
            onRemove
              ? () => onRemove(movie.imdbID)
              : onAdd
                ? () => onAdd(movie)
                : undefined
          }
          disabled={isSaving || isAdded}
        >
          {onRemove
            ? 'Remove from favourites'
            : isSaving
              ? 'Saving...'
              : isAdded
                ? 'Added to favourites'
                : 'Favourite'}
        </button>
      </div>
    </li>
  )
}

export default MovieCard
