import { Product } from './Product'; // Eine Produktkarte holen

export function ProductsGrid({ products, loadCart }) { // Alle Produkte als Raster
  return (
    <div className="products-grid">
      {products.map((product) => { // Jedes Produkt durchgehen
        return (
          <Product key={product.id} product={product} loadCart={loadCart} /> // key = eindeutige id
        );
      })}
    </div>
  );
}