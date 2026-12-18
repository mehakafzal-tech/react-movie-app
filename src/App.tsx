import {
  Navigate,
  Route,
  Routes,
  useNavigate,
} from 'react-router'
import type { Movie } from './types/Movie'
import Header from './components/Header'
import HomeView from './pages/Home/HomeView'
import FavouritesView from './pages/Favourites/FavouritesView'
import AuthView from './pages/Auth/AuthView'
import { useAuth } from './context/AuthContext'
import { useHomeViewModel } from './pages/Home/useHomeViewModel'

function App() {
  const homeViewModel = useHomeViewModel()
  const { user, authLoading, logout } = useAuth()
  const navigate = useNavigate()

  async function handleAddFavourite(movie: Movie): Promise<void> {
    if (!user) {
      navigate('/auth')
      return
    }

    await homeViewModel.handleAddFavourite(movie, user.uid)
  }

  const authLoadingMessage = (
    <p role="status" aria-live="polite">
      Checking your sign-in status...
    </p>
  )

  return (
    <>
      <Header
        query={homeViewModel.query}
        onQueryChange={homeViewModel.setQuery}
        onSearch={homeViewModel.handleSearch}
        onHome={homeViewModel.handleHome}
        isAuthenticated={Boolean(user)}
        onLogout={logout}
      />
      <Routes>
        <Route
          path="/"
          element={
            <HomeView
              movies={homeViewModel.movies}
              loading={homeViewModel.loading}
              error={homeViewModel.error}
              favouriteIds={homeViewModel.favouriteIds}
              savingFavouriteIds={homeViewModel.savingFavouriteIds}
              handleAddFavourite={handleAddFavourite}
            />
          }
        />
        <Route
          path="/auth"
          element={
            authLoading ? (
              authLoadingMessage
            ) : user ? (
              <Navigate to="/" replace />
            ) : (
              <AuthView />
            )
          }
        />
        <Route
          path="/favourites"
          element={
            authLoading ? (
              authLoadingMessage
            ) : user ? (
              <FavouritesView />
            ) : (
              <Navigate to="/auth" replace />
            )
          }
        />
      </Routes>
    </>
  )
}

export default App
