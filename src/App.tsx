import axios from 'axios'; // Daten vom Backend holen
import { Routes, Route } from 'react-router'; // Routen-Bausteine holen
import { useState, useEffect } from 'react'; // Hooks holen
import { HomePage } from './pages/home/HomePage'; // Startseite holen
import { CheckoutPage } from './pages/checkout/CheckoutPage'; // Kasse holen
import { OrdersPage } from './pages/orders/OrdersPage'; // Bestellungen holen
import './App.css'

function App() { // Ganze App, wählt die Seite
  const [cart, setCart] = useState([]); // Warenkorb-State

  const loadCart = async () => { // Warenkorb neu laden
    const response = await axios.get('/api/cart-items?expand=product'); // Warenkorb mit Produkten laden
    setCart(response.data); // Warenkorb speichern
  };

  useEffect(() => { // Einmal beim Start
    loadCart();
  }, []); // [] = nur einmal

  return (
    <Routes> {/* Passende Seite zur URL */}
      <Route index element={<HomePage cart={cart} loadCart={loadCart} />} /> {/* URL / */}
      <Route path="checkout" element={<CheckoutPage cart={cart} loadCart={loadCart} />} /> {/* URL /checkout */}
      <Route path="orders" element={<OrdersPage cart={cart} />} /> {/* URL /orders */}
    </Routes>
  )
}

export default App // App für main.tsx freigeben
