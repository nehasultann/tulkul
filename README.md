# Tul Kul — 100% Pure Kashmiri

**Live site: [tulkul.in](https://tulkul.in)**

The online shop for Tul Kul: almonds, walnuts, apricots, figs, berries, saffron, honey, spices and kehwa, all from the orchards of Kashmir. Customers browse the harvest, fill a cart, and place their order on WhatsApp.

## Features

- **Storefront:** hero, shop by category, bestsellers, gifting hampers, customer reviews and the brand story.
- **Product pages:** one page per product, with photos, price, reviews and related products.
- **Cart and WhatsApp checkout:** the customer enters shipping details and taps **Place order**, and WhatsApp opens with the full order filled in.
- **Online payment (switched off for now):** Razorpay plus phone-OTP login through Supabase. See [Turning online payment back on](#turning-online-payment-back-on).
- **Mobile-first:** responsive layouts, touch-sized buttons, and no zoom-on-tap in iOS Safari.
- **Link previews and search:** link previews when the site is shared, plus `sitemap.xml` and `robots.txt`.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) with React 19 and TypeScript
- [Tailwind CSS 4](https://tailwindcss.com)
- [Supabase](https://supabase.com) for auth and orders (optional)
- [Razorpay](https://razorpay.com) for payments (optional)
- Hosted on [Netlify](https://www.netlify.com)

## Running locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To test on a phone, connect it to the same Wi-Fi and open `http://<your-computer's-IP>:3000`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

The site runs without any environment variables: browsing, the cart and WhatsApp checkout all work.

## Environment variables

These are only needed for online payment and login. Put them in `.env.local` for local work, and in **Netlify → Site configuration → Environment variables** for the live site. Never commit them.

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase public (anon) key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only key, used to mark orders as paid |
| `RAZORPAY_KEY_ID` | Razorpay key ID |
| `RAZORPAY_KEY_SECRET` | Razorpay secret, server-only |

## Project structure

```
public/images/
  photos/      product photos
  real/        Tul Kul's own photos: hampers, stalls, packaging, reviews
src/
  app/                    pages (home, products, about, contact, cart)
    api/checkout/         Razorpay order + payment verification
    sitemap.ts, robots.ts
  components/             UI: ProductCard, Reviews, CheckoutPanel, WhatWeDo, …
  lib/
    products.ts           the catalogue: names, prices, weights, photos
    reviews.ts            customer reviews
    contact.ts            WhatsApp number, Instagram, email, site URL
  proxy.ts                refreshes the login session (skipped without Supabase)
next.config.ts            security headers
```

## Editing the content

- **Products and prices:** edit [`src/lib/products.ts`](src/lib/products.ts). Put photos in `public/images/photos/`.
- **Reviews:** edit [`src/lib/reviews.ts`](src/lib/reviews.ts). Use real customer words, with their permission.
- **WhatsApp number, Instagram, email:** edit [`src/lib/contact.ts`](src/lib/contact.ts).

## Turning online payment back on

1. Add all five environment variables above in Netlify.
2. In [`src/components/CheckoutPanel.tsx`](src/components/CheckoutPanel.tsx), set `ONLINE_PAYMENT_ENABLED = true` and put back the `PhoneAuth` login step.
3. Redeploy.

## Deployment

Every push to `main` deploys automatically to Netlify at [tulkul.in](https://tulkul.in). `http://` and `www.` addresses redirect to `https://tulkul.in`.

## Security

- **HTTPS everywhere,** with HSTS.
- **Security headers** in [`next.config.ts`](next.config.ts): Content-Security-Policy, clickjacking protection (`X-Frame-Options`, `frame-ancestors`), `nosniff`, Referrer-Policy and Permissions-Policy. The `X-Powered-By` header is turned off.
- **Prices are worked out on the server.** The checkout API ignores any amount sent by the browser.
- **Checkout requests are validated:** whole-number quantities with limits, length-limited fields, and a 6-digit pincode. Malformed requests get a `400`, not a crash.
- **Razorpay payment signatures** are verified with a timing-safe comparison.
- **No secrets in the repo,** and `.env*` files are git-ignored.
- **DDoS protection:** pages are pre-rendered and served from Netlify's CDN, which also filters network-level attacks. For extra protection on `/api/*`, add a rate-limit rule in the Netlify dashboard (**Site configuration → Security**) if your plan includes it.
- **Keep dependencies patched:** run `npm audit` regularly and update Next.js when security releases come out.
