import 'server-only'
import type { Movie } from '../types/Movie'
import type { OmdbSearchResponse } from '../types/Omdb'

const API_URL = 'https://www.omdbapi.com/'

export class MovieServiceError extends Error {
  constructor(message: string, public readonly status: number) {
    super(message)
    this.name = 'MovieServiceError'
  }
}

export function validateMovieQuery(query: string): string {
  const cleaned = query.trim()
  if (cleaned.length < 2 || cleaned.length > 100) {
    throw new MovieServiceError('Enter a search of 2 to 100 characters.', 400)
  }
  return cleaned
}

function isMovie(value: unknown): value is Movie {
  if (!value || typeof value !== 'object') return false
  const movie = value as Record<string, unknown>
  return ['Title', 'Year', 'imdbID', 'Type', 'Poster'].every(
    (key) => typeof movie[key] === 'string',
  ) && Boolean(movie.imdbID)
}

export async function searchMovies(query: string): Promise<Movie[]> {
  const cleaned = validateMovieQuery(query)
  const apiKey = process.env.OMDB_API_KEY?.trim()
  if (!apiKey || apiKey === 'your_omdb_api_key_here') {
    throw new MovieServiceError('Movie service is not configured.', 503)
  }

  const url = new URL(API_URL)
  url.search = new URLSearchParams({ apikey: apiKey, s: cleaned }).toString()

  let response: Response
  try {
    response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(10000) })
  } catch {
    throw new MovieServiceError('Could not reach the movie service. Please try again.', 502)
  }

  if (!response.ok) {
    throw new MovieServiceError('The movie service returned an error. Please try again.', 502)
  }

  let result: OmdbSearchResponse
  try {
    result = await response.json() as OmdbSearchResponse
  } catch {
    throw new MovieServiceError('The movie service returned an invalid response.', 502)
  }

  if (!result || typeof result !== 'object') {
    throw new MovieServiceError('The movie service returned an invalid response.', 502)
  }
  if (result.Response === 'False') {
    if (result.Error === 'Movie not found!') {
      throw new MovieServiceError('No movies found for this search.', 404)
    }
    throw new MovieServiceError('The movie service could not complete the request.', 502)
  }
  if (result.Response !== 'True' || !Array.isArray(result.Search) || !result.Search.every(isMovie)) {
    throw new MovieServiceError('The movie service returned an invalid response.', 502)
  }
  return result.Search
}
