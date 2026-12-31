import 'server-only'
import type { Movie } from '../types/Movie'
import { MovieServiceError, searchMovies } from './omdbMovieService'

const KEYWORDS = [
  'Batman', 'Avengers', 'Harry Potter', 'Star Wars', 'Spider-Man',
  'Marvel', 'Disney', 'Matrix', 'Lord of the Rings', 'Fast',
  'Mission Impossible', 'Pixar', 'Horror', 'Comedy', 'Action',
]

function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const current = copy[i]
    copy[i] = copy[j]
    copy[j] = current
  }
  return copy
}

export async function initialMovies(): Promise<Movie[]> {
  const keywords = shuffle(KEYWORDS)
  const movies = new Map<string, Movie>()
  let lastError: unknown

  for (let index = 0; index < keywords.length && movies.size < 20; index += 5) {
    const results = await Promise.allSettled(keywords.slice(index, index + 5).map(searchMovies))
    for (const result of results) {
      if (result.status === 'fulfilled') {
        for (const movie of result.value) movies.set(movie.imdbID, movie)
      } else {
        lastError = result.reason
        if (result.reason instanceof MovieServiceError && result.reason.status === 503) {
          throw result.reason
        }
      }
    }
  }

  if (movies.size === 0) {
    throw lastError instanceof MovieServiceError
      ? lastError
      : new MovieServiceError('Could not load movies right now.', 502)
  }
  return shuffle([...movies.values()]).slice(0, 20)
}
