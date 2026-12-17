import { Search, SlidersHorizontal } from "lucide-react";

export default function SearchFilterBar({
  search, onSearchChange, category, onCategoryChange,
  stockFilter, onStockFilterChange, categories
}) {
  return (
    <section className="filter-panel" aria-label="Recherche et filtres">
      <label className="search-box">
        <Search size={19} />
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Rechercher un produit..."
          aria-label="Rechercher un produit"
        />
      </label>
      <label className="select-box">
        <SlidersHorizontal size={17} />
        <select value={category} onChange={(event) => onCategoryChange(event.target.value)} aria-label="Filtrer par catégorie">
          {categories.map((item) => <option key={item} value={item}>{item === "Toutes" ? "Toutes les catégories" : item}</option>)}
        </select>
      </label>
      <div className="stock-tabs" role="group" aria-label="Disponibilité">
        {[["all", "Tout"], ["available", "En stock"], ["unavailable", "Rupture"]].map(([value, label]) => (
          <button key={value} type="button" className={stockFilter === value ? "stock-tab active" : "stock-tab"} onClick={() => onStockFilterChange(value)}>
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
