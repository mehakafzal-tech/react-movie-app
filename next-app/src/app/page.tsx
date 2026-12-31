import Link from 'next/link'
import MovieCard from '../components/MovieCard'
import MovieSearch from '../components/MovieSearch'
import { initialMovies } from '../services/homeMovieService'
import type { Movie } from '../types/Movie'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  let movies: Movie[]
  let error: string | null = null

  try {
    movies = await initialMovies()
  } catch {
    movies = []
    error = 'Movies are unavailable right now. Please try again later.'
  }

  return (
    <main className="page-shell">
      <p className="page-label">
        Movie collection
      </p>
      <h1 className="page-heading">
        Welcome to the Movie Website
      </h1>
      <p className="page-description">
        Discover a selection of movies from OMDb.
      </p>
      <Link
        href="/favourites"
        className="action-primary mt-6"
      >
        Explore Favourites
      </Link>
      <MovieSearch initialContent={error ? (
        <p role="alert" className="mt-6 rounded-lg border border-red-200 bg-error-surface p-4 text-error">
          {error}
        </p>
      ) : (
        <ul className="movie-grid mt-6">
          {movies.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)}
        </ul>
      )} />
    </main>
  )
}
