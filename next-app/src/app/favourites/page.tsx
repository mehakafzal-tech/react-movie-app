import FavouritesContent from '../../components/FavouritesContent'

export default function FavouritesPage() {
  return (
    <main className="page-shell">
      <p className="page-label">
        Your collection
      </p>
      <h1 className="page-heading">Favourites</h1>
      <p className="page-description">
        Your favourite movies are saved in this browser.
      </p>
      <FavouritesContent />
    </main>
  )
}

