import axios from 'axios'; // Daten ans Backend schicken
import { useNavigate } from 'react-router'; // Seite per Code wechseln
import { formatMoney } from '../../utils/money'; // Preis-Formatierer holen

export function PaymentSummary({ paymentSummary, loadCart }) { // Kostenübersicht
  const navigate = useNavigate(); // Funktion zum Seitenwechsel

  const createOrder = async () => { // Klick auf Place your order
    await axios.post('/api/orders'); // Bestellung anlegen
    await loadCart(); // Warenkorb ist jetzt leer
    navigate('/orders'); // Zur Bestellseite
  };

  return (
    <div className="payment-summary">
      <div className="payment-summary-title">
        Payment Summary
      </div>

      {paymentSummary && ( // Erst wenn geladen
        <>
          <div className="payment-summary-row">
            <div>Items ({paymentSummary.totalItems}):</div>
            <div className="payment-summary-money">
              {formatMoney(paymentSummary.productCostCents)}
            </div>
          </div>

          <div className="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div className="payment-summary-money">
              {formatMoney(paymentSummary.shippingCostCents)}
            </div>
          </div>

          <div className="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div className="payment-summary-money">
              {formatMoney(paymentSummary.totalCostBeforeTaxCents)}
            </div>
          </div>

          <div className="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div className="payment-summary-money">
              {formatMoney(paymentSummary.taxCents)}
            </div>
          </div>

          <div className="payment-summary-row total-row">
            <div>Order total:</div>
            <div className="payment-summary-money">
              {formatMoney(paymentSummary.totalCostCents)}
            </div>
          </div>

          <button className="place-order-button button-primary"
            onClick={createOrder}> {/* Bestellung abschicken */}
            Place your order
          </button>
        </>
      )}
    </div>
  );
}