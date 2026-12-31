import { searchMovies } from '../../services/omdbMovieService'

export const dynamic = 'force-dynamic'

export default async function HealthPage() {
  let sampleTitle: string | null = null
  let error: string | null = null

  try {
    const movies = await searchMovies('Batman')
    sampleTitle = movies[0]?.Title ?? null
    if (!sampleTitle) error = 'The movie service returned no sample movies.'
  } catch (checkError) {
    error = checkError instanceof Error
      ? checkError.message
      : 'The movie service could not be checked. Please try again.'
  }

  const checkedAt = new Date().toISOString()

  return (
    <main className="page-shell">
      <section className="surface-panel mx-auto max-w-xl">
        <p className="page-label">
          Service status
        </p>
        <h1 className="page-heading">Health check</h1>
        <dl className="mt-6 space-y-4">
          <div>
            <dt className="text-sm font-semibold text-muted">Application</dt>
            <dd className="mt-1 font-semibold text-ink">Running</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-muted">OMDb API</dt>
            <dd className={error ? 'mt-1 font-semibold text-error' : 'mt-1 font-semibold text-primary'}>
              {error ? 'Unavailable' : 'Connected'}
            </dd>
          </div>
          {sampleTitle && (
            <div>
              <dt className="text-sm font-semibold text-muted">Sample movie</dt>
              <dd className="mt-1 text-ink">{sampleTitle}</dd>
            </div>
          )}
          <div>
            <dt className="text-sm font-semibold text-muted">Checked at (UTC)</dt>
            <dd className="mt-1 break-words text-ink"><time dateTime={checkedAt}>{checkedAt}</time></dd>
          </div>
        </dl>
        {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-error">{error}</p>}
      </section>
    </main>
  )
}
