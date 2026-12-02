import { it, expect, describe } from 'vitest';
import { formatMoney } from './money'; // Funktion, die getestet wird

describe('formatMoney', () => { // Testgruppe
  it('formats 1999 cents as $19.99', () => { // Ein Test
    expect(formatMoney(1999)).toBe('$19.99'); // Ergebnis muss stimmen
  });

  it('displays 2 decimals', () => {
    expect(formatMoney(1090)).toBe('$10.90');
    expect(formatMoney(100)).toBe('$1.00'); // Auch mit zwei Nullen
  });
});
