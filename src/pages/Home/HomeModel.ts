import { searchMovies } from '../../services/omdbMovieService'
import type { Movie } from '../../types/Movie'

const INITIAL_SEARCH_KEYWORDS = [
  'Batman',
  'Avengers',
  'Harry Potter',
  'Star Wars',
  'Spider-Man',
  'Marvel',
  'Disney',
  'Matrix',
  'Lord of the Rings',
  'Fast',
  'Mission Impossible',
  'Pixar',
  'Horror',
  'Comedy',
  'Action',
]

const INITIAL_MOVIE_COUNT = 20
const SEARCH_BATCH_SIZE = 5
let initialMoviesRequest: Promise<Movie[]> | null = null

function shuffle<T>(items: T[]): T[] {
  const shuffled = [...items]

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    ;[shuffled[index], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[index],
    ]
  }

  return shuffled
}

export async function getMovies(query: string): Promise<Movie[]> {
  const cleanedQuery = query.trim()

  if (cleanedQuery.length < 2) {
    throw new Error('Please enter at least two characters to search for movies.')
  }

  return searchMovies(cleanedQuery)
}

export async function saveMovieAsFavourite(
  userId: string,
  movie: Movie,
): Promise<void> {
  const { addFavourite } = await import('../../services/firebaseService')
  await addFavourite(userId, movie)
}

export function initialMovies(): Promise<Movie[]> {
  if (!initialMoviesRequest) {
    const request = loadInitialMovies()
    initialMoviesRequest = request

    void request.then(
      () => {
        if (initialMoviesRequest === request) {
          initialMoviesRequest = null
        }
      },
      () => {
        if (initialMoviesRequest === request) {
          initialMoviesRequest = null
        }
      },
    )
  }

  return initialMoviesRequest
}

async function loadInitialMovies(): Promise<Movie[]> {
  const keywords = shuffle(INITIAL_SEARCH_KEYWORDS)
  const uniqueMovies = new Map<string, Movie>()

  for (
    let startIndex = 0;
    startIndex < keywords.length && uniqueMovies.size < INITIAL_MOVIE_COUNT;
    startIndex += SEARCH_BATCH_SIZE
  ) {
    const keywordBatch = keywords.slice(startIndex, startIndex + SEARCH_BATCH_SIZE)
    const movieBatches = await Promise.all(keywordBatch.map(searchMovies))

    for (const movieBatch of movieBatches) {
      for (const movie of movieBatch) {
        uniqueMovies.set(movie.imdbID, movie)
      }
    }
  }

  const shuffledMovies = shuffle([...uniqueMovies.values()])

  if (shuffledMovies.length < INITIAL_MOVIE_COUNT) {
    throw new Error(
      `OMDb returned only ${shuffledMovies.length} unique movies; ${INITIAL_MOVIE_COUNT} are needed.`,
    )
  }

  return shuffledMovies.slice(0, INITIAL_MOVIE_COUNT)
}
