import type { Movie } from '../types/Movie'
import FavouriteButton from './FavouriteButton'
import MoviePoster from './MoviePoster'

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <li className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
      <MoviePoster key={movie.Poster} movie={movie} />
      <div className="flex min-w-0 flex-1 flex-col items-start p-3 sm:p-4">
        <h2 className="break-words text-base font-semibold leading-snug text-ink">{movie.Title}</h2>
        <p className="mb-3 mt-2 break-words text-sm capitalize text-muted">{movie.Year} · {movie.Type}</p>
        <FavouriteButton movie={movie} />
      </div>
    </li>
  )
}
