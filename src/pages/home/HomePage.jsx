import axios from 'axios'; // Daten vom Backend holen
import { useEffect, useState } from 'react'; // Hooks holen
import { Header } from '../../components/Header'; // Header holen
import { ProductsGrid } from './ProductsGrid'; // Produkt-Raster holen
import './HomePage.css'; // Styles für die Startseite

export function HomePage({ cart, loadCart }) { // Startseite, bekommt Warenkorb
  const [products, setProducts] = useState([]); // Produkte-State

  useEffect(() => { // Einmal beim Laden
    const getHomeData = async () => {
      const response = await axios.get('/api/products'); // Alle Produkte laden
      setProducts(response.data); // Produkte speichern
    };

    getHomeData();
  }, []); // [] = nur einmal

  return (
    <>
      <title>Ecommerce Project</title> {/* Tab-Titel */}

      <Header cart={cart} /> {/* Warenkorb weitergeben */}

      <div className="home-page">
        <ProductsGrid products={products} loadCart={loadCart} /> {/* Produkte weitergeben */}
      </div>
    </>
  );
}