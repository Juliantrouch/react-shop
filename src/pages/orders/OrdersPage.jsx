import axios from 'axios'; // Daten vom Backend holen
import dayjs from 'dayjs'; // Datum formatieren
import { useState, useEffect, Fragment } from 'react'; // Hooks + Fragment holen
import { Header } from '../../components/Header'; // Header holen
import { formatMoney } from '../../utils/money'; // Preis-Formatierer holen
import './OrdersPage.css'; // Styles für Bestellungen

export function OrdersPage({ cart }) { // Bestellseite, bekommt Warenkorb
  const [orders, setOrders] = useState([]); // Bestellungen-State

  useEffect(() => { // Einmal beim Laden
    axios.get('/api/orders?expand=products') // Bestellungen mit Produkten laden
      .then((response) => {
        setOrders(response.data); // Bestellungen speichern
      });
  }, []);

  return (
    <>
      <title>Orders</title> {/* Tab-Titel */}

      <Header cart={cart} /> {/* Warenkorb weitergeben */}

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <div className="orders-grid">
          {orders.map((order) => { // Jede Bestellung durchgehen
            return (
              <div key={order.id} className="order-container">

                <div className="order-header">
                  <div className="order-header-left-section">
                    <div className="order-date">
                      <div className="order-header-label">Order Placed:</div>
                      <div>{dayjs(order.orderTimeMs).format('MMMM D')}</div> {/* z.B. August 12 */}
                    </div>
                    <div className="order-total">
                      <div className="order-header-label">Total:</div>
                      <div>{formatMoney(order.totalCostCents)}</div>
                    </div>
                  </div>

                  <div className="order-header-right-section">
                    <div className="order-header-label">Order ID:</div>
                    <div>{order.id}</div>
                  </div>
                </div>

                <div className="order-details-grid">
                  {order.products.map((orderProduct) => { // Jedes Produkt der Bestellung
                    return (
                      <Fragment key={orderProduct.product.id}> {/* Gruppe ohne extra div */}
                        <div className="product-image-container">
                          <img src={orderProduct.product.image} />
                        </div>

                        <div className="product-details">
                          <div className="product-name">
                            {orderProduct.product.name}
                          </div>
                          <div className="product-delivery-date">
                            Arriving on: {dayjs(orderProduct.estimatedDeliveryTimeMs).format('MMMM D')}
                          </div>
                          <div className="product-quantity">
                            Quantity: {orderProduct.quantity}
                          </div>
                          <button className="buy-again-button button-primary">
                            <img className="buy-again-icon" src="images/icons/buy-again.png" />
                            <span className="buy-again-message">Add to Cart</span>
                          </button>
                        </div>

                        <div className="product-actions">
                          <a href="/tracking">
                            <button className="track-package-button button-secondary">
                              Track package
                            </button>
                          </a>
                        </div>
                      </Fragment>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}