import type { Dispatch, SetStateAction } from 'react'
import type { Movie } from './Movie'

export type HomeModel = Record<string, never>

export type HomeViewModel = {
  query: string
  setQuery: Dispatch<SetStateAction<string>>
  movies: Movie[]
  loading: boolean
  error: string | null
  favouriteIds: string[]
  savingFavouriteIds: string[]
  handleHome: () => Promise<void>
  handleSearch: () => Promise<void>
  handleAddFavourite: (movie: Movie, userId: string) => Promise<void>
}

export type HomeViewProps = Pick<
  HomeViewModel,
  'movies' | 'loading' | 'error' | 'favouriteIds' | 'savingFavouriteIds'
> & {
  handleAddFavourite: (movie: Movie) => Promise<void>
}
