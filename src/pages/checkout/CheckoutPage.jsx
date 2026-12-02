import axios from 'axios'; // Daten vom Backend holen
import { useState, useEffect } from 'react'; // Hooks holen
import { OrderSummary } from './OrderSummary'; // Artikel-Liste holen
import { PaymentSummary } from './PaymentSummary'; // Kostenübersicht holen
import './checkout-header.css'; // Styles für Kassen-Header
import './CheckoutPage.css'; // Styles für die Kasse

export function CheckoutPage({ cart, loadCart }) { // Kasse, bekommt Warenkorb
  const [deliveryOptions, setDeliveryOptions] = useState([]); // Lieferoptionen-State
  const [paymentSummary, setPaymentSummary] = useState(null); // null = noch nicht geladen

  useEffect(() => { // Laden, wenn sich der Warenkorb ändert
    const fetchCheckoutData = async () => {
      let response = await axios.get(
        '/api/delivery-options?expand=estimatedDeliveryTime'
      );
      setDeliveryOptions(response.data); // Lieferoptionen speichern

      response = await axios.get('/api/payment-summary'); // Kosten laden
      setPaymentSummary(response.data); // Kosten speichern
    };

    fetchCheckoutData();
  }, [cart]); // Neu bei jeder Warenkorb-Änderung

  return (
    <>
      <title>Checkout</title> {/* Tab-Titel */}

      <div className="checkout-header">
        <div className="header-content">
          <div className="checkout-header-left-section">
            <a href="/">
              <img className="logo" src="images/logo.png" />
              <img className="mobile-logo" src="images/mobile-logo.png" />
            </a>
          </div>

          <div className="checkout-header-middle-section">
            Checkout (<a className="return-to-home-link"
              href="/">3 items</a>)
          </div>

          <div className="checkout-header-right-section">
            <img src="images/icons/checkout-lock-icon.png" />
          </div>
        </div>
      </div>

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart={loadCart} /> {/* Artikel anzeigen */}

          <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} /> {/* Kosten anzeigen */}
        </div>
      </div>
    </>
  );
}