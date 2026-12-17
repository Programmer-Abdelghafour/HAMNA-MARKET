import { Heart, ArrowUpRight } from "lucide-react";
import styles from "../modules/ProductCard.module.css";

export default function ProductCard({ product, isFavorite, onToggleFavorite, onSelect }) {
  return (
    <article className={styles.card}>
      <button className={styles.favorite} type="button" onClick={() => onToggleFavorite(product.id)} aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}>
        <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
      </button>
      <button className={styles.productMain} type="button" onClick={() => onSelect(product)}>
        <div className={styles.visual} style={{ backgroundColor: product.color }}>
          <span>{product.emoji}</span>
          <small className={product.stock ? styles.inStock : styles.outStock}>{product.stock ? "Disponible" : "Épuisé"}</small>
        </div>
        <div className={styles.info}>
          <span className={styles.category}>{product.category}</span>
          <h3>{product.name}</h3>
          <p>{product.seller}</p>
          <div className={styles.bottom}>
            <strong>{product.price} <small>DH / {product.unit}</small></strong>
            <span className={styles.arrow}><ArrowUpRight size={17} /></span>
          </div>
        </div>
      </button>
    </article>
  );
}
