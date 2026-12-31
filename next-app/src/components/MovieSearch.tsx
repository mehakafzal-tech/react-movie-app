'use client'

import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import type { Movie } from '../types/Movie'
import MovieCard from './MovieCard'

type SearchResponse = { movies?: Movie[]; error?: string }

export default function MovieSearch({ initialContent }: { initialContent: ReactNode }) {
  const [query, setQuery] = useState('')
  const [searchedQuery, setSearchedQuery] = useState<string | null>(null)
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [noResults, setNoResults] = useState(false)
  const request = useRef<AbortController | null>(null)

  useEffect(() => () => request.current?.abort(), [])

  function reset() {
    request.current?.abort()
    request.current = null
    setQuery('')
    setSearchedQuery(null)
    setMovies([])
    setLoading(false)
    setError(null)
    setNoResults(false)
  }

  async function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleaned = query.trim()
    if (!cleaned) return

    request.current?.abort()
    request.current = null
    setError(null)
    setNoResults(false)
    if (cleaned.length < 2 || cleaned.length > 100) {
      setLoading(false)
      setError('Enter a search of 2 to 100 characters.')
      return
    }

    const controller = new AbortController()
    request.current = controller
    setLoading(true)
    setSearchedQuery(cleaned)
    setMovies([])

    try {
      const response = await fetch(`/api/movies?query=${encodeURIComponent(cleaned)}`, {
        signal: controller.signal,
      })
      const data = await response.json() as SearchResponse
      if (request.current !== controller) return
      if (response.status === 404) {
        setNoResults(true)
      } else if (!response.ok || !Array.isArray(data.movies)) {
        setError(data.error ?? 'Could not search for movies. Please try again.')
      } else {
        setMovies(data.movies)
        setNoResults(data.movies.length === 0)
      }
    } catch {
      if (request.current === controller && !controller.signal.aborted) {
        setError('Could not search for movies. Check your connection and try again.')
      }
    } finally {
      if (request.current === controller) {
        setLoading(false)
        request.current = null
      }
    }
  }

  return (
    <section className="mt-8" aria-label="Movie search">
      <form onSubmit={search} className="surface-panel flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <label htmlFor="movie-search" className="mb-2 block text-sm font-semibold text-ink">
            Search by movie title
          </label>
          <input
            id="movie-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            maxLength={100}
            placeholder="e.g. Batman"
            className="min-h-11 w-full rounded-lg border border-border bg-surface px-3 py-2 text-ink focus:outline-2 focus:outline-primary"
          />
        </div>
        <button type="submit" disabled={!query.trim()} className="action-primary">
          Search
        </button>
        <button type="button" onClick={reset} className="action-secondary">
          Clear
        </button>
      </form>
      {error && <p role="alert" className="mt-4 rounded-lg bg-error-surface p-3 text-error">{error}</p>}
      {loading && <p role="status" className="mt-4 rounded-lg bg-surface p-3 text-muted">Searching for movies...</p>}
      {searchedQuery === null ? initialContent : !loading && !error && (
        noResults ? (
          <p role="status" className="mt-6 text-muted">No movies found. Try another title.</p>
        ) : (
          <>
            <h2 className="mt-6 text-xl font-bold text-ink">Results for “{searchedQuery}”</h2>
            <ul className="movie-grid mt-4">
              {movies.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)}
            </ul>
          </>
        )
      )}
    </section>
  )
}
