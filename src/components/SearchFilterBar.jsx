function SearchFilterBar({
  categories,
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  onlyAvailable,
  onToggleAvailable,
  onlyFavorites,
  onToggleFavorites,
  onResetFilters
}) {
  return (
    <div className="filters-bar">

      {/* Barre de recherche */}
      <input
        type="text"
        placeholder="Rechercher un produit..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      {/* Catégories */}
      <div>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => onCategoryChange(cat)}
            style={{
              backgroundColor:
                selectedCategory === cat ? "#2563eb" : "#eeeeee",
              color:
                selectedCategory === cat ? "white" : "black",
              padding: "10px 15px",
              margin: "5px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer"
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Filtres */}
      <label>
        <input
          type="checkbox"
          checked={onlyAvailable}
          onChange={onToggleAvailable}
        />
        En stock uniquement
      </label>

      <label>
        <input
          type="checkbox"
          checked={onlyFavorites}
          onChange={onToggleFavorites}
        />
        Favoris uniquement
      </label>

      {/* Réinitialisation */}
      <button type="button" onClick={onResetFilters}>
        Réinitialiser
      </button>

    </div>
  );
}

export default SearchFilterBar;