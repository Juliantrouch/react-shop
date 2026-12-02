import dayjs from 'dayjs'; // Datum formatieren
import axios from 'axios'; // Daten ans Backend schicken
import { formatMoney } from '../../utils/money'; // Preis-Formatierer holen

export function DeliveryOptions({ cartItem, deliveryOptions, loadCart }) { // Lieferoptionen für einen Artikel
  return (
    <div className="delivery-options">
      <div className="delivery-options-title">
        Choose a delivery option:
      </div>
      {deliveryOptions.map((deliveryOption) => {
        let priceString = 'FREE Shipping'; // Standard: kostenlos

        if (deliveryOption.priceCents > 0) { // Kostet etwas?
          priceString = `${formatMoney(deliveryOption.priceCents)} - Shipping`;
        }

        const updateDeliveryOption = async () => { // Klick auf eine Option
          await axios.put(`/api/cart-items/${cartItem.productId}`, { // Option im Backend ändern
            deliveryOptionId: deliveryOption.id
          });
          await loadCart(); // Warenkorb neu laden
        };

        return (
          <div key={deliveryOption.id} className="delivery-option"
            onClick={updateDeliveryOption}> {/* Ganze Zeile klickbar */}
            <input type="radio"
              checked={deliveryOption.id === cartItem.deliveryOptionId} // Gewählte Option markieren
              onChange={() => {}} // Leer, Klick läuft über die Zeile
              className="delivery-option-input"
              name={`delivery-option-${cartItem.productId}`} />
            <div>
              <div className="delivery-option-date">
                {dayjs(deliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
              </div>
              <div className="delivery-option-price">
                {priceString}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}