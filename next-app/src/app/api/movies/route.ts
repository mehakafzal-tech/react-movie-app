import { NextResponse } from 'next/server'
import { MovieServiceError, searchMovies } from '../../../services/omdbMovieService'

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get('query') ?? ''
  try {
    const movies = await searchMovies(query)
    return NextResponse.json({ movies }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    const status = error instanceof MovieServiceError ? error.status : 500
    const message = error instanceof MovieServiceError
      ? error.message
      : 'Could not search for movies right now.'
    return NextResponse.json({ error: message }, {
      status,
      headers: { 'Cache-Control': 'no-store' },
    })
  }
}
