import type { Movie } from '../types/Movie'
import type { OmdbSearchResponse } from '../types/Omdb'
export type { Movie } from '../types/Movie'
export type { OmdbSearchResponse } from '../types/Omdb'

const API_URL = 'https://www.omdbapi.com/'

export async function searchMovies(query: string): Promise<Movie[]> {
  const apiKey = import.meta.env.VITE_OMDB_API_KEY

  if (!apiKey) {
    console.error('[OMDb] API key is missing.')
    throw new Error('Missing OMDb API key. Set VITE_OMDB_API_KEY in your environment.')
  }

  console.info('[OMDb] Sending movie search request.')
  const params = new URLSearchParams({ apikey: apiKey, s: query })
  let response: Response

  try {
    response = await fetch(`${API_URL}?${params.toString()}`)
  } catch (error) {
    console.error('[OMDb] Request could not reach the API.', error)
    const details = error instanceof Error ? error.message : 'Network error'
    throw new Error(`Could not reach the OMDb API: ${details}`)
  }

  if (!response.ok) {
    console.error(`[OMDb] HTTP request failed with status ${response.status}.`)
    throw new Error(
      `OMDb request failed with HTTP ${response.status}${response.statusText ? ` ${response.statusText}` : ''}.`,
    )
  }

  const result = (await response.json()) as OmdbSearchResponse

  if (result.Response === 'False') {
    console.error('[OMDb] Search failed:', result.Error)
    throw new Error(`OMDb search failed: ${result.Error}`)
  }

  console.info(`[OMDb] Search succeeded with ${result.Search.length} result(s).`)
  return result.Search
}
