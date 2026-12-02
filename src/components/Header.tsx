import { Link } from 'react-router'; // Link ohne Neuladen
import './header.css'; // Styles für den Header

type HeaderProps = { // TypeScript: so sehen die Props aus
  cart: { // Liste von Warenkorb-Artikeln
    productId: string;
    quantity: number;
    deliveryOptionId: string;
  }[]; // [] = Array davon
};

export function Header({ cart }: HeaderProps) { // Header, bekommt Warenkorb
  let totalQuantity = 0; // Anzahl aller Artikel

  cart.forEach((cartItem) => { // Jeden Artikel durchgehen
    totalQuantity += cartItem.quantity; // Menge dazuzählen
  });

  return (
    <div className="header">
      <div className="left-section">
        <Link to="/" className="header-link"> {/* Zur Startseite */}
          <img className="logo"
            src="images/logo-white.png" />
          <img className="mobile-logo"
            src="images/mobile-logo-white.png" />
        </Link>
      </div>

      <div className="middle-section">
        <input className="search-bar" type="text" placeholder="Search" />

        <button className="search-button">
          <img className="search-icon" src="images/icons/search-icon.png" />
        </button>
      </div>

      <div className="right-section">
        <Link className="orders-link header-link" to="/orders"> {/* Zu den Bestellungen */}

          <span className="orders-text">Orders</span>
        </Link>

        <Link className="cart-link header-link" to="/checkout"> {/* Zur Kasse */}
          <img className="cart-icon" src="images/icons/cart-icon.png" />
          <div className="cart-quantity">{totalQuantity}</div> {/* Echte Anzahl */}
          <div className="cart-text">Cart</div>
        </Link>
      </div>
    </div>
  );
}