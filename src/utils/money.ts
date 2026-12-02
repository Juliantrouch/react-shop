export function formatMoney(amountCents: number) { // Cent in Dollar-Text, nur Zahlen erlaubt
  return `$${(amountCents / 100).toFixed(2)}`; // z.B. 1090 -> $10.90
}