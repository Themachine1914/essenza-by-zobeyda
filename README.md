# Essenza by Zobeyda

Artisan e-commerce for the U.S. market: **23 candles** and **23 soaps** from Zobeyda Díaz’s catalog. Stack: React, TypeScript, Vite, Tailwind, Firestore.

Retail prices are **Price TBD** until the client confirms them. Product photos are cropped from the recipe pages and can be swapped later.

## Local development

```bash
cd essenza-store
cp .env.example .env
npm install
npm run dev
```

Open the printed URL (usually `http://localhost:5173`). The catalog loads from `src/data/products.seed.ts` so you can browse without Firebase.

## Environment variables

Copy `.env.example` and replace every `YOUR_*` value.

| Variable | Used for |
|---|---|
| `VITE_FIREBASE_*` | Save orders to Firestore and Zelle receipts to Storage |
| `VITE_PAYPAL_CLIENT_ID` | PayPal Smart Buttons (only when product prices are set) |
| `VITE_ZELLE_HANDLE` | Zelle destination shown at checkout |
| `VITE_ZELLE_NAME` | Optional display name next to the handle |

Without Firebase, Zelle orders are stored in `localStorage` under `essenza-orders` (development only).

## Firestore

Create a Firebase web app, enable **Firestore** and **Storage**, then paste the config into `.env` and into Vercel Project Settings → Environment Variables.

Suggested collections:

- `products/{id}` — optional live catalog (seed is `src/data/firestoreSeed.ts`)
- `orders/{id}` — checkout records, including `paymentStatus: pending_verification` for Zelle
- Storage path `zelle-proofs/{orderId}/{fileName}`

Until retail prices exist, PayPal stays disabled. Customers can still place a Zelle reservation; status remains **pending verification**.

## Deploy on Vercel

1. Push this `essenza-store` folder as the Git root, **or** set Root Directory to `essenza-store` if the repo is the parent project.
2. In [Vercel](https://vercel.com/new), import the GitHub repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output: `dist`.
4. Add the `VITE_*` environment variables (Production + Preview).
5. Deploy. `vercel.json` rewrites all routes to `index.html` so React Router works.
6. Optional CLI:

```bash
cd essenza-store
npx vercel login
npx vercel
npx vercel --prod
```

After deploy, walk Home → Shop (Candles / Soaps / search) → product → Add to basket → Checkout → Zelle reservation, and confirm the confirmation page shows **pending verification**.
