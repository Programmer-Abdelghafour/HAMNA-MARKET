import ProductCard from "./ProductCard";

export default function ProductList({ products, favorites, onToggleFavorite, onSelect }) {
  if (products.length === 0) {
    return <div className="empty-state"><span>🔎</span><h3>Aucun produit trouvé</h3><p>Essayez de modifier votre recherche ou vos filtres.</p></div>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favorites.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
