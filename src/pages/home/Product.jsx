import axios from 'axios'; // Daten ans Backend schicken
import { useState } from 'react'; // State-Hook holen
import { formatMoney } from '../../utils/money'; // Preis-Formatierer holen

export function Product({ product, loadCart }) { // Eine Produktkarte
  const [quantity, setQuantity] = useState(1); // Gewählte Menge

  const addToCart = async () => { // Klick auf Add to Cart
    await axios.post('/api/cart-items', { // Neuen Artikel ans Backend
      productId: product.id,
      quantity
    });
    await loadCart(); // Warenkorb neu laden
  };

  const selectQuantity = (event) => { // Menge im Dropdown geändert
    const quantitySelected = Number(event.target.value); // Text in Zahl
    setQuantity(quantitySelected); // Menge merken
  };

  return (
    <div className="product-container"
      data-testid="product-container"> {/* Für Tests finden */}
      <div className="product-image-container">
        <img className="product-image"
          data-testid="product-image"
          src={product.image} />
      </div>

      <div className="product-name limit-text-to-2-lines">
        {product.name}
      </div>

      <div className="product-rating-container">
        <img className="product-rating-stars"
          data-testid="product-rating-stars-image"
          src={`images/ratings/rating-${product.rating.stars * 10}.png`} />
        <div className="product-rating-count link-primary">
          {product.rating.count}
        </div>
      </div>

      <div className="product-price">
        {formatMoney(product.priceCents)} {/* Preis in Dollar */}
      </div>

      <div className="product-quantity-container">
        <select value={quantity} onChange={selectQuantity}> {/* Gesteuert vom State */}
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
        </select>
      </div>

      <div className="product-spacer"></div>

      <div className="added-to-cart">
        <img src="images/icons/checkmark.png" />
        Added
      </div>

      <button className="add-to-cart-button button-primary"
        data-testid="add-to-cart-button"
        onClick={addToCart}> {/* In den Warenkorb */}
        Add to Cart
      </button>
    </div>
  );
}