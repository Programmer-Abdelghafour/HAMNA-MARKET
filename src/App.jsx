import { useMemo, useState } from "react";
import { Leaf, ShoppingBag, Heart } from "lucide-react";
import Header from "./components/Header";
import SearchFilterBar from "./components/SearchFilterBar";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import { products, categories } from "./data/products";

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Toutes");
  const [stockFilter, setStockFilter] = useState("all");
  const [favorites, setFavorites] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showFavorites, setShowFavorites] = useState(false);

  const filteredProducts = useMemo(() => products.filter((product) => {
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || `${product.name} ${product.description} ${product.seller}`.toLowerCase().includes(query);
    const matchesCategory = category === "Toutes" || product.category === category;
    const matchesStock = stockFilter === "all" || (stockFilter === "available" ? product.stock : !product.stock);
    const matchesFavorites = !showFavorites || favorites.includes(product.id);
    return matchesSearch && matchesCategory && matchesStock && matchesFavorites;
  }), [search, category, stockFilter, favorites, showFavorites]);

  function toggleFavorite(id) {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function resetFilters() {
    setSearch("");
    setCategory("Toutes");
    setStockFilter("all");
    setShowFavorites(false);
  }

  return (
    <div className="app-shell">
      <Header favoriteCount={favorites.length} />
      <main>
        <section className="welcome">
          <div className="welcome-copy">
            <span className="eyebrow"><Leaf size={14} /> LE MARCHÉ DE CHEZ NOUS</span>
            <h1>Les bons produits,<br /><em>près de chez vous.</em></h1>
            <p>Découvrez les produits des commerçants et producteurs locaux de Benguerir.</p>
            <div className="welcome-stats">
              <span><strong>12</strong><small>Produits locaux</small></span>
              <span><strong>100%</strong><small>Esprit local</small></span>
            </div>
          </div>
          <div className="welcome-art" aria-hidden="true">
            <div className="art-circle"></div><span className="art-emoji one">🍊</span><span className="art-emoji two">🥬</span><span className="art-emoji three">🥖</span><span className="art-emoji four">🍯</span>
            <div className="art-note"><strong>Salam Benguerir !</strong><small>Votre marché local</small></div>
          </div>
        </section>

        <section className="catalog-section">
          <div className="section-heading">
            <div><span className="eyebrow">À DÉCOUVRIR</span><h2>Notre catalogue</h2><p>Des produits sélectionnés avec soin.</p></div>
            <button className={showFavorites ? "favorites-toggle selected" : "favorites-toggle"} onClick={() => setShowFavorites((value) => !value)} type="button">
              <Heart size={17} fill={showFavorites ? "currentColor" : "none"} /> Mes favoris ({favorites.length})
            </button>
          </div>

          <SearchFilterBar
            search={search} onSearchChange={setSearch}
            category={category} onCategoryChange={setCategory}
            stockFilter={stockFilter} onStockFilterChange={setStockFilter}
            categories={categories}
          />

          <div className="results-line"><span><ShoppingBag size={15} /> {filteredProducts.length} produit{filteredProducts.length !== 1 ? "s" : ""} trouvé{filteredProducts.length !== 1 ? "s" : ""}</span>
            {(search || category !== "Toutes" || stockFilter !== "all" || showFavorites) && <button type="button" onClick={resetFilters}>Effacer les filtres</button>}
          </div>
          <ProductList products={filteredProducts} favorites={favorites} onToggleFavorite={toggleFavorite} onSelect={setSelectedProduct} />
        </section>
      </main>
      <footer><div className="footer-brand"><Leaf size={17} /> RHAMNA MARKET</div><span>Fait avec ♥ à Benguerir · Projet pédagogique OFPPT</span></footer>
      <ProductDetail product={selectedProduct} isFavorite={selectedProduct ? favorites.includes(selectedProduct.id) : false} onClose={() => setSelectedProduct(null)} onToggleFavorite={toggleFavorite} />
    </div>
  );
}
