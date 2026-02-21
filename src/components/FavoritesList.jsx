function FavoritesList({ favorites, onRemoveFavorite }) {
  return (
    <div className="favorites-section">
      <h3 className="favorites-title">Favorites</h3>
      {favorites.length === 0 ? (
        <p className="favorites-empty">No favorite quotes yet. Click the heart to add some!</p>
      ) : (
        <div className="favorites-grid">
          {favorites.map((fav) => (
            <div key={fav.text} className="favorite-card">
              <button
                className="delete-btn"
                onClick={() => onRemoveFavorite(fav.text)}
                title="Remove from favorites"
              >
                🗑
              </button>
              <p className="favorite-text">"{fav.text}"</p>
              <p className="favorite-author">— {fav.author}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default FavoritesList
