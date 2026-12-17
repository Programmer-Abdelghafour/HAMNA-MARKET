
function Footer({ totalCount }) {
  return (
    <footer className="footer">
      <div className="footer-content">

        <h3>RHAMNA MARKET</h3>

        <p>
          Découvrez les meilleurs produits du terroir,
          de l'artisanat et de la technologie.
        </p>

        <p className="footer-count">
          {totalCount} produits référencés dans notre catalogue.
        </p>

        <span>
          © {new Date().getFullYear()} RHAMNA MARKET
          — ISTA Benguerir. Tous droits réservés.
        </span>

      </div>
    </footer>
  );
}

export default Footer;
