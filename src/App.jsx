
import { useState } from "react";

import { products } from "./data/products";

import Header from "./components/Header";
import Footer from "./components/Footer";
import SearchFilterBar from "./components/SearchFilterBar";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";

import "./styles/App.css";

function App() {
  // Search state
  const [searchTerm, setSearchTerm] = useState("");

  // Category state
  const [selectedCategory, setSelectedCategory] = useState("Tous");

  // Availability filter
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  // Favorites filter
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  // Selected product
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Favorites IDs
  const [favorites, setFavorites] = useState([]);

  // Get unique categories
  const categories = [
    "Tous",
    ...new Set(products.map((product) => product.category))
  ];

  // Toggle favorite
  const toggleFavorite = (productId) => {
    setFavorites((prevFavorites) =>
      prevFavorites.includes(productId)
        ? prevFavorites.filter((id) => id !== productId)
        : [...prevFavorites, productId]
    );
  };

  // Reset all filters
  const resetFilters = () => {
    setSearchTerm("");
    setSelectedCategory("Tous");
    setOnlyAvailable(false);
    setOnlyFavorites(false);
  };

  // Filter products
  const filteredProducts = products.filter((product) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search) ||
      product.origin.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search);

    const matchesCategory =
      selectedCategory === "Tous" ||
      product.category === selectedCategory;

    const matchesAvailability =
      !onlyAvailable || product.stock > 0;

    const matchesFavorites =
      !onlyFavorites || favorites.includes(product.id);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesAvailability &&
      matchesFavorites
    );
  });

  return (
    <>
      <Header
        totalProducts={products.length}
        visibleCount={filteredProducts.length}
        favoritesCount={favorites.length}
      />

      <main className="app-container">

        <div className="page-heading">
          <h2>Découvrez nos produits</h2>
          <p>
            Les meilleurs produits de Rhamna réunis dans un seul endroit.
          </p>
        </div>

        <div className="catalog-layout">

          <SearchFilterBar
            categories={categories}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onlyAvailable={onlyAvailable}
            onToggleAvailable={setOnlyAvailable}
            onlyFavorites={onlyFavorites}
            onToggleFavorites={setOnlyFavorites}
            onResetFilters={resetFilters}
          />

          <ProductList
            products={filteredProducts}
            favorites={favorites}
            selectedProductId={selectedProduct?.id}
            onSelectProduct={setSelectedProduct}
            onToggleFavorite={toggleFavorite}
            onResetFilters={resetFilters}
          />

          <ProductDetail
            product={selectedProduct}
            isFavorite={
              selectedProduct
                ? favorites.includes(selectedProduct.id)
                : false
            }
            onToggleFavorite={toggleFavorite}
            onClose={() => setSelectedProduct(null)}
          />

        </div>
      </main>

      <Footer totalCount={products.length} />
    </>
  );
}

export default App;
