import type { HomeViewProps } from '../../types/Home'
import MovieCard from '../../components/MovieCard/MovieCard'
import './HomeView.css'

function HomeView({
  movies,
  loading,
  error,
  favouriteIds,
  savingFavouriteIds,
  handleAddFavourite,
}: HomeViewProps) {
  return (
    <main className="home-page">
      <div className="home-page__intro">
        <p className="home-page__eyebrow">Movie collection</p>
        <h1>Find your next favorite</h1>
        <p className="home-page__description">
          Browse a fresh selection or search for a movie by title.
        </p>
      </div>

      {loading && (
        <p className="home-page__message" role="status">
          Loading movies...
        </p>
      )}
      {error && (
        <p className="home-page__message home-page__message--error" role="alert">
          {error}
        </p>
      )}
      {!loading && !error && movies.length === 0 && (
        <p className="home-page__message">
          Search for a movie to see matching results.
        </p>
      )}

      <ul className="movie-grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onAdd={handleAddFavourite}
            isAdded={favouriteIds.includes(movie.imdbID)}
            isSaving={savingFavouriteIds.includes(movie.imdbID)}
          />
        ))}
      </ul>
    </main>
  )
}

export default HomeView
