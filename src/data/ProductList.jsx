
import ProductCard from "./ProductCard";

function ProductList({
  products,
  favorites,
  selectedProductId,
  onSelectProduct,
  onToggleFavorite,
  onResetFilters
}) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <h2>😕 Aucun produit trouvé</h2>

        <p>
          Aucun produit ne correspond à votre recherche.
        </p>

        <button
          type="button"
          onClick={onResetFilters}
        >
          Réinitialiser les filtres
        </button>
      </div>
    );
  }

  return (
    <section className="products-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favorites.includes(product.id)}
          isSelected={selectedProductId === product.id}
          onSelectProduct={onSelectProduct}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </section>
  );
}

export default ProductList;
