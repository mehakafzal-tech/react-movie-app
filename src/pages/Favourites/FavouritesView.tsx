import MovieCard from '../../components/MovieCard/MovieCard'
import { useFavouritesViewModel } from './useFavouritesViewModel'
import '../Home/HomeView.css'

function FavouritesView() {
  const { favourites, loading, error, removeMovie } = useFavouritesViewModel()

  return (
    <main className="home-page">
      <div className="home-page__intro">
        <p className="home-page__eyebrow">Your collection</p>
        <h1>Favourites</h1>
        <p className="home-page__description">
          The movies you have saved for later.
        </p>
      </div>

      {loading && (
        <p className="home-page__message" role="status">
          Loading favourites...
        </p>
      )}
      {error && (
        <p className="home-page__message home-page__message--error" role="alert">
          {error}
        </p>
      )}
      {!loading && !error && favourites.length === 0 && (
        <p className="home-page__message">
          You have no favourites yet. Add a movie from Home and it will show up
          here.
        </p>
      )}

      <ul className="movie-grid">
        {favourites.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onRemove={removeMovie}
          />
        ))}
      </ul>
    </main>
  )
}

export default FavouritesView
