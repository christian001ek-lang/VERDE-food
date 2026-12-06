# VERDÉ — Fresh Market

A responsive, multi-page fresh-food and grocery marketplace demo built with React, Vite, React Router, Framer Motion and Lucide icons.

## Project purpose
VERDÉ helps shoppers discover fresh fruits, vegetables and everyday grocery products, browse categories, search and sort products, save favorites, add products to a shopping bag, and find simple recipe inspiration.

## Target users
- People shopping for fresh produce and everyday groceries
- Shoppers looking for quick product discovery
- People looking for simple healthy meal inspiration

## Main features
- Multi-page navigation: Home, Shop, Recipes, Our Story and Contact
- Responsive layout for desktop, tablet and mobile
- Light/dark theme toggle (saved in local storage)
- Product search, category filters and sorting
- Add-to-bag, quantity controls, remove items and subtotal
- Wishlist toggle
- Recipe inspiration page
- Contact form with required-field validation and demo success state
- Newsletter form demo
- Page transitions and animated product cards

## Run locally
1. Install Node.js (LTS).
2. Extract this project folder.
3. Open a terminal in the folder that contains `package.json`.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Technology
- React
- Vite
- React Router
- Framer Motion
- Lucide React
- CSS

## Important demo limitations
- Product information is sample data stored in `src/data.js`.
- Product photos are loaded from Unsplash and need an internet connection.
- Cart and wishlist are frontend-only and are not connected to a database or user accounts.
- Checkout is a demonstration only; no payment is collected.
- Contact and newsletter forms show frontend confirmation only and do not send messages to a server.
- No real delivery service, inventory, authentication, or admin dashboard is connected.

## Suggested next steps
Conduct short interviews with potential shoppers, validate the product categories and delivery needs, then plan a backend, database, authentication, order management and payment integration. Do not describe demo-only features as live services.
