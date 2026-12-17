import { X, Heart, MapPin, Store } from "lucide-react";
import styles from "../modules/ProductDetail.module.css";

export default function ProductDetail({ product, isFavorite, onClose, onToggleFavorite }) {
  if (!product) return null;

  return (
    <div className={styles.overlay} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <aside className={styles.panel} role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <button className={styles.close} type="button" onClick={onClose} aria-label="Fermer"><X /></button>
        <div className={styles.hero} style={{ backgroundColor: product.color }}><span>{product.emoji}</span></div>
        <div className={styles.content}>
          <span className={styles.category}>{product.category}</span>
          <h2 id="detail-title">{product.name}</h2>
          <p className={styles.price}>{product.price} DH <small>/ {product.unit}</small></p>
          <span className={product.stock ? styles.available : styles.unavailable}>{product.stock ? "● Disponible en stock" : "● Actuellement en rupture"}</span>
          <p className={styles.description}>{product.description}</p>
          <div className={styles.meta}><Store size={18} /><span><small>Vendeur</small><strong>{product.seller}</strong></span></div>
          <div className={styles.meta}><MapPin size={18} /><span><small>Localisation</small><strong>Benguerir, Maroc</strong></span></div>
          <button className={styles.favoriteButton} type="button" onClick={() => onToggleFavorite(product.id)}>
            <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
            {isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
          </button>
        </div>
      </aside>
    </div>
  );
}
