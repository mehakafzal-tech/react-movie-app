import type { Movie } from './Movie'

export type OmdbSearchResponse =
  | {
      Search: Movie[]
      totalResults: string
      Response: 'True'
    }
  | {
      Response: 'False'
      Error: string
    }
