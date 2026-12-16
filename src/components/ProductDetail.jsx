import styles from './ProductDetail.module.css'
import products from '../data/products.json'
  ({ product, isFavorite, onToggleFavorite, onClose }) => {
    if (!product) {
      return null
    }

    const stock = Number(product.stock ?? 0)
    let stockLabel = 'Rupture de stock'
    let stockColor = '#b42318'

    if (stock > 5) {
      stockLabel = 'En stock'
      stockColor = '#16803c'
    } else if (stock > 0) {
      stockLabel = 'Stock limité'
      stockColor = '#b85c00'
    }

    const formattedPrice = new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
    }).format(Number(product.price))

    return (
      <article className={styles.panel} aria-labelledby="product-detail-name">
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Détail du produit</p>
            <h2 className={styles.title} id="product-detail-name">
              {product.name}
            </h2>
          </div>
          <button
            className={styles.closeButton}
            type="button"
            onClick={onClose}
            aria-label="Fermer le détail du produit"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </header>

        <p className={styles.description}>{product.description}</p>

        <dl className={styles.details}>
          <div className={styles.detail}>
            <dt>Catégorie</dt>
            <dd>{product.category}</dd>
          </div>
          <div className={styles.detail}>
            <dt>Origine</dt>
            <dd>{product.origin}</dd>
          </div>
          <div className={styles.detail}>
            <dt>Note</dt>
            <dd className={styles.rating}>
              <span className={styles.star} aria-hidden="true">
                ★
              </span>
              {product.rating} <span className={styles.outOf}>/ 5</span>
            </dd>
          </div>
          <div className={styles.detail}>
            <dt>Disponibilité</dt>
            <dd
              className={styles.stock}
              style={{ color: stockColor }}
              aria-live="polite"
            >
              {stockLabel}
            </dd>
          </div>
        </dl>

        <footer className={styles.footer}>
          <p className={styles.price}>{formattedPrice}</p>
          <div className={styles.actions}>
            <button
              className={styles.favoriteButton}
              type="button"
              onClick={() => onToggleFavorite(product.id)}
            >
              {isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
            </button>
            <button
              className={styles.closeTextButton}
              type="button"
              onClick={onClose}
            >
              Fermer
            </button>
          </div>
        </footer>
      </article>
    )
  }

export default ProductDetail
