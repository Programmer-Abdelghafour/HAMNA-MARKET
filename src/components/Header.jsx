
function Header({ totalProducts, visibleCount, favoritesCount }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="brand">
          <span className="brand-icon">🛍️</span>

          <div>
            <h1>RHAMNA MARKET</h1>
            <p>Le meilleur du terroir, de l'artisanat et de la technologie.</p>
          </div>
        </div>

        <div className="header-stats">
          <div className="stat-card">
            <span>Produits affichés</span>
            <strong>{visibleCount} / {totalProducts}</strong>
          </div>

          <div className="stat-card">
            <span>Mes favoris</span>
            <strong>❤️ {favoritesCount}</strong>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
