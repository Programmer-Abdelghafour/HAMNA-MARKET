import { ShoppingBasket, MapPin } from "lucide-react";

export default function Header({ favoriteCount }) {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="RHAMNA MARKET accueil">
        <span className="brand-mark"><ShoppingBasket size={23} /></span>
        <span><strong>RHAMNA</strong><small>MARKET</small></span>
      </a>
      <div className="header-location"><MapPin size={16} /> <span>Benguerir, Maroc</span></div>
      <div className="header-favorites">♡ <span>{favoriteCount} favoris</span></div>
    </header>
  );
}
