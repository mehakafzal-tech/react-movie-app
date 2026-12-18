import type { Movie } from './Movie'

export type HeaderProps = {
  query: string
  onQueryChange: (query: string) => void
  onSearch: () => void
  onHome: () => void
  isAuthenticated: boolean
  onLogout: () => Promise<void>
}

export type MovieCardProps = {
  movie: Movie
  onRemove?: (imdbID: string) => void
  onAdd?: (movie: Movie) => void
  isAdded?: boolean
  isSaving?: boolean
}
