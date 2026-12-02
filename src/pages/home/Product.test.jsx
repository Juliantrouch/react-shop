import { it, expect, describe, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react'; // Komponente im Test anzeigen
import userEvent from '@testing-library/user-event'; // Klicks simulieren
import axios from 'axios';
import { Product } from './Product';

vi.mock('axios'); // Kein echtes Backend im Test

describe('Product component', () => { // Testgruppe
  let product;
  let loadCart;

  beforeEach(() => { // Vor jedem Test frisch
    product = {
      id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      image: "images/products/athletic-cotton-socks-6-pairs.jpg",
      name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
      rating: {
        stars: 4.5,
        count: 87
      },
      priceCents: 1090,
      keywords: ["socks", "sports", "apparel"]
    };

    loadCart = vi.fn(); // Fake-Funktion
  });

  it('displays the product details correctly', () => { // Test: Anzeige
    render(<Product product={product} loadCart={loadCart} />); // Komponente rendern

    expect(
      screen.getByText('Black and Gray Athletic Cotton Socks - 6 Pairs')
    ).toBeInTheDocument();

    expect(
      screen.getByText('$10.90')
    ).toBeInTheDocument();

    expect(
      screen.getByTestId('product-image')
    ).toHaveAttribute('src', 'images/products/athletic-cotton-socks-6-pairs.jpg');

    expect(
      screen.getByTestId('product-rating-stars-image')
    ).toHaveAttribute('src', 'images/ratings/rating-45.png');

    expect(
      screen.getByText('87')
    ).toBeInTheDocument();
  });

  it('adds a product to the cart', async () => { // Test: Button
    render(<Product product={product} loadCart={loadCart} />);

    const user = userEvent.setup();
    const addToCartButton = screen.getByTestId('add-to-cart-button');
    await user.click(addToCartButton); // Klick simulieren

    expect(axios.post).toHaveBeenCalledWith( // Wurde richtig gesendet?
      '/api/cart-items',
      {
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 1
      }
    );
    expect(loadCart).toHaveBeenCalled(); // Warenkorb neu geladen?
  });
});