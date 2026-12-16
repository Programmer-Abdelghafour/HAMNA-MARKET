
function Footer({ totalCount }) {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>RHAMNA MARKET</h3>

        <p>
          Valoriser les produits locaux et accompagner
          les consommateurs de la région de Rhamna.
        </p>

        <span>© {new Date().getFullYear()} RHAMNA MARKET — ISTA Benguerir</span>

        <p className="footer-count">
          {totalCount} produits référencés
        </p>
      </div>
    </footer>
  );
}

export default Footer;
