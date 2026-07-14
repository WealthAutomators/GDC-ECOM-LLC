# GDC ECOM LLC

A production-quality ecommerce storefront built with Next.js App Router, TypeScript, and Tailwind CSS.

GDC ECOM LLC — *Beautiful Products. Everyday Value.* — is a curated online marketplace for electronics, home, kitchen, beauty, sports, and lifestyle essentials. Brand assets, colors, copy, and product data are data-driven, so the storefront can be re-themed without rewriting components.

## Tech Stack

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **shadcn/ui** (Radix primitives)
- **Lucide Icons**
- **Framer Motion** (subtle animations)
- **Embla Carousel**
- **React Context** (cart, wishlist, recently viewed)
- **localStorage** persistence (no backend)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # Production build
npm run start   # Start production server
```

## Design

Apple-inspired minimal retail: quiet typography, oversized lifestyle photography, generous whitespace, and graphite / modern blue / warm amber accents.

## Images

Product and lifestyle imagery can be refreshed locally via Unsplash (API key in `.env.local` only — never commit):

```bash
node scripts/fetch-gdc-images.mjs
```
