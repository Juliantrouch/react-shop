import axios from 'axios'; // Daten ans Backend schicken
import dayjs from 'dayjs'; // Datum formatieren
import { formatMoney } from '../../utils/money'; // Preis-Formatierer holen
import { DeliveryOptions } from './DeliveryOptions'; // Lieferoptionen holen

export function OrderSummary({ cart, deliveryOptions, loadCart }) { // Alle Artikel im Warenkorb
  return (
    <div className="order-summary">
      {deliveryOptions.length > 0 && cart.map((cartItem) => { // Erst wenn Optionen geladen
        const selectedDeliveryOption = deliveryOptions // Gewählte Option suchen
          .find((deliveryOption) => {
            return deliveryOption.id === cartItem.deliveryOptionId; // Passende id?
          });

        const deleteCartItem = async () => { // Klick auf Delete
          await axios.delete(`/api/cart-items/${cartItem.productId}`); // Artikel im Backend löschen
          await loadCart(); // Warenkorb neu laden
        };

        return (
          <div key={cartItem.productId} className="cart-item-container">
            <div className="delivery-date">
              Delivery date: {dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
            </div>

            <div className="cart-item-details-grid">
              <img className="product-image"
                src={cartItem.product.image} />

              <div className="cart-item-details">
                <div className="product-name">
                  {cartItem.product.name}
                </div>
                <div className="product-price">
                  {formatMoney(cartItem.product.priceCents)}
                </div>
                <div className="product-quantity">
                  <span>
                    Quantity: <span className="quantity-label">{cartItem.quantity}</span>
                  </span>
                  <span className="update-quantity-link link-primary">
                    Update
                  </span>
                  <span className="delete-quantity-link link-primary"
                    onClick={deleteCartItem}> {/* Artikel entfernen */}
                    Delete
                  </span>
                </div>
              </div>

              <DeliveryOptions cartItem={cartItem} deliveryOptions={deliveryOptions} loadCart={loadCart} />
            </div>
          </div>
        );
      })}
    </div>
  );
}