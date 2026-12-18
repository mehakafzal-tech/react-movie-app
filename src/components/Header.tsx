import { useState } from 'react'
import { Link } from 'react-router'
import type { HeaderProps } from '../types/Components'
import './Header.css'

function Header({
  query,
  onQueryChange,
  onSearch,
  onHome,
  isAuthenticated,
  onLogout,
}: HeaderProps) {
  const [logoutError, setLogoutError] = useState<string | null>(null)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSearch()
  }

  async function handleLogout() {
    setLogoutError(null)

    try {
      await onLogout()
    } catch (error) {
      setLogoutError(
        error instanceof Error ? error.message : 'Could not log out. Please try again.',
      )
    }
  }

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <Link className="site-nav__link" to="/" onClick={onHome}>
          Home
        </Link>
        <Link className="site-nav__link" to="/favourites">
          Favourites
        </Link>
        {!isAuthenticated && (
          <Link className="site-nav__link" to="/auth">
            Login
          </Link>
        )}
        {isAuthenticated && (
          <button
            className="site-nav__button"
            type="button"
            onClick={() => void handleLogout()}
          >
            Logout
          </button>
        )}
        {logoutError && (
          <span className="site-nav__error" role="alert">
            {logoutError}
          </span>
        )}
      </nav>

      <form className="site-search" onSubmit={handleSubmit}>
        <label className="visually-hidden" htmlFor="site-search-input">
          Search
        </label>
        <input
          className="site-search__input"
          id="site-search-input"
          type="search"
          placeholder="Search..."
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
        <button className="site-search__button" type="submit">
          Search
        </button>
      </form>
    </header>
  )
}

export default Header
