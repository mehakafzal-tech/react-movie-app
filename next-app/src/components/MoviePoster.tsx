'use client'

import { useState } from 'react'
import type { Movie } from '../types/Movie'

export default function MoviePoster({ movie }: { movie: Movie }) {
  const [failed, setFailed] = useState(false)
  const hasPoster = /^https?:\/\//i.test(movie.Poster)

  return (
    <div className="flex aspect-[2/3] items-center justify-center overflow-hidden bg-slate-100">
      {hasPoster && !failed ? (
        // OMDb supplies poster URLs from multiple external hosts.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={movie.Poster}
          alt={`${movie.Title} poster`}
          loading="lazy"
          width={300}
          height={450}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="px-3 text-center text-sm text-muted">No poster available</span>
      )}
    </div>
  )
}
