# VOLT — Performance Cold Brew

An original, production-quality front-end for a functional cold brew brand.
Built with Next.js 16 (App Router) + Tailwind CSS 4. Deploy-ready for Vercel.

## What this is

A complete storefront UI for a fictional brand called **VOLT**:

- Editorial hero with animated product can and marquee band
- Product lineup — four products with add-to-cart
- Functional ingredients section
- Testimonials, FAQ accordion, newsletter CTA
- Slide-out cart drawer with quantities, free-shipping progress, subtotal,
  and a demo checkout confirmation
- Fully responsive (desktop, tablet, 390px mobile)
- Custom fonts (Hando display + Affairs body), reduced-motion support

All product cans are original vector artwork — nothing is copied from a
reference site. The design language (palette, type, copy) is unique to VOLT.

## Run locally

```bash
npm install
npm run dev
```

> If you're on Windows and see a "Failed to load SWC binary" error, this is a
> machine security policy blocking Next's native compiler — not a code problem.
> Use the WASM dev script instead:
>
> ```bash
> npm run dev:wasm
> ```

## Deploy to Vercel

**Option A — CLI (fastest):**

```bash
npx vercel login
npx vercel --prod
```

When asked "Set up and deploy?", answer `Y`. Framework preset auto-detects
Next.js. Your live URL prints when done.

**Option B — Dashboard:**

1. Push this folder to a GitHub repo.
2. On [vercel.com/new](https://vercel.com/new), import the repo.
3. Click Deploy — no settings needed.

## Project structure

```
app/
  page.tsx            — the full storefront (hero, products, sections, cart flows)
  layout.tsx          — metadata + shell
  globals.css         — design system: tokens, fonts, animations, components
  components/
    Navbar.tsx        — sticky nav + mobile menu
    CartDrawer.tsx    — slide-over cart with checkout demo
    Footer.tsx        — footer + newsletter form
  lib/
    products.ts       — product catalog data
    cart.tsx          — cart state (localStorage persistence)
    hooks.ts          — scroll reveal + nav scroll state
public/
  img/                — brand cans (SVG), backgrounds, portraits
  fonts/              — Hando + Affairs (woff2)
  preview.html        — static design preview (optional, for demos)
```

## Notes for the practical

- Everything works offline once installed — no external APIs.
- Cart persists across reloads via localStorage.
- The checkout is a front-end demo; no payment is processed.
- `public/preview.html` is a static snapshot of the design if you ever need
  to present without running a server.
