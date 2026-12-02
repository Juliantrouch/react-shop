# React-Shop – Lernprojekt aus dem React-Kurs

Ein Online-Shop gebaut mit **React, TypeScript und Vite**. Das Projekt stammt aus dem Kurs **"React Tutorial Full Course" von SuperSimpleDev** (YouTube). Das ist der Endstand des Kurses, den ich gerade durcharbeite, mit meinen eigenen kurzen Kommentaren im Code. Es ist ein **Kurs-Projekt**, keine eigene Idee.

Den gleichen Shop habe ich vorher schon ohne Framework gebaut ([MyShop](https://github.com/Juliantrouch/MyShop)). Hier sieht man, wie dieselbe Seite mit React aufgebaut wird.

---

## Was man machen kann

- Produkte ansehen und in den **Warenkorb** legen
- Im **Checkout** Lieferart wählen und Produkte löschen, die Kosten werden neu berechnet
- **Bestellung abschicken** und auf der Bestellseite ansehen

---

## Was ich dabei gelernt habe

- **Komponenten** und **Props** (`Header`, `ProductsGrid`, `OrderSummary`, `PaymentSummary` …)
- **State** mit `useState` und Laden von Daten mit `useEffect`
- **Routing** mit React Router (Startseite, Checkout, Bestellungen)
- Daten vom Backend holen und senden mit **axios** (`async/await`)
- **TypeScript** Grundlagen
- **Tests** mit Vitest und Testing Library
- Projekt mit **Vite** und **npm** aufsetzen

---

## Lokal starten

Der Shop braucht das Backend aus dem Kurs (läuft auf Port 3000).

```
npm install
npm run dev
```

Tests laufen mit `npx vitest`.

---

## Credits

- Kurs, Grundcode, Backend und Produktbilder: [SuperSimpleDev](https://www.youtube.com/@SuperSimpleDev)
- Lernprojekt, hat nichts mit Amazon zu tun.
