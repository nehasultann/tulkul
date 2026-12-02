"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/components/CartProvider";
import { formatPrice } from "@/lib/format";
import { getProductBySlug } from "@/lib/products";
import { useState } from "react";
import CheckoutPanel, { OrderPlaced, type PlacedOrder } from "@/components/CheckoutPanel";
import DirectOrder from "@/components/DirectOrder";

export default function CartPage() {
  const { items, setQty, removeItem, subtotal, count } = useCart();
  const [placed, setPlaced] = useState<PlacedOrder | null>(null);

  if (placed) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 sm:px-6">
        <div className="rounded-3xl border border-tan bg-paper p-8 shadow-[0_30px_60px_rgba(47,32,19,0.15)] sm:p-10">
          <OrderPlaced placed={placed} />
          <ul className="mt-8 divide-y divide-tan border-t border-tan text-sm">
            {placed.items.map((i) => (
              <li key={i.slug} className="flex items-center gap-3 py-3">
                <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg">
                  <Image src={i.photo} alt={i.name} fill sizes="44px" className="object-cover" />
                </span>
                <span className="flex-1 text-ink">
                  {i.name} <span className="text-walnut-light">× {i.qty}</span>
                </span>
                <span className="text-walnut">{formatPrice(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between border-t border-tan pt-3 font-medium text-ink">
            <span>Total</span>
            <span className="font-serif text-xl text-rust">{formatPrice(placed.total)}</span>
          </div>
          <Link
            href="/products"
            className="mt-3 block py-3 text-center text-xs uppercase tracking-wider text-walnut-light transition-colors hover:text-rust"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-serif text-4xl text-ink">Your cart is empty</h1>
        <p className="mt-3 text-walnut-light">
          Nothing gathered yet — go pick something from the harvest.
        </p>
        <Link
          href="/products"
          className="mt-8 inline-block rounded-full bg-rust px-8 py-3 text-sm font-medium uppercase tracking-wider text-cream hover:bg-rust-dark"
        >
          Shop the Harvest
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-baseline justify-between gap-4">
        <h1 className="font-serif text-4xl text-ink">Your Cart</h1>
        <Link
          href="/products"
          className="-my-3 py-3 text-xs uppercase tracking-wider text-walnut-light transition-colors hover:text-rust"
        >
          Continue shopping
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-5">
        {/* Items — one card, divided rows, rather than separate floating cards */}
        <div className="overflow-hidden rounded-2xl border border-tan bg-paper lg:col-span-3">
          <div className="flex items-center justify-between border-b border-tan px-5 py-3">
            <span className="text-xs uppercase tracking-[0.2em] text-walnut-light">
              {count} {count === 1 ? "item" : "items"}
            </span>
          </div>

          <ul className="divide-y divide-tan">
            {items.map((item) => {
              // Cart storage predates category, so resolve it from the catalog.
              const product = getProductBySlug(item.slug);
              const href = product
                ? `/products/${product.category}/${product.slug}`
                : "/products";

              return (
                <li key={item.slug} className="flex gap-4 px-5 py-4">
                  <Link
                    href={href}
                    className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-cream"
                  >
                    <Image
                      src={item.photo}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between gap-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link
                          href={href}
                          className="truncate font-serif text-lg leading-tight text-ink transition-colors hover:text-rust"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-walnut">
                          {item.weight} · {formatPrice(item.price)}
                        </p>
                      </div>
                      <span className="shrink-0 font-medium text-rust">
                        {formatPrice(item.price * item.qty)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 rounded-full border border-tan-dark">
                        <button
                          type="button"
                          onClick={() => setQty(item.slug, item.qty - 1)}
                          className="flex h-10 w-10 items-center justify-center rounded-full text-lg text-walnut transition-colors hover:text-rust"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          −
                        </button>
                        <span className="w-7 text-center text-sm text-ink">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQty(item.slug, item.qty + 1)}
                          className="flex h-10 w-10 items-center justify-center rounded-full text-lg text-walnut transition-colors hover:text-rust"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.slug)}
                        className="-mr-2 px-2 py-3 text-xs uppercase tracking-wider text-walnut-light transition-colors hover:text-rust"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Checkout — one sticky card so it stays in view while scrolling items */}
        <aside className="lg:sticky lg:top-24 lg:col-span-2">
          <div className="overflow-hidden rounded-2xl border border-tan bg-paper">
            <div className="px-6 pt-6">
              <h2 className="font-serif text-2xl text-ink">Order Summary</h2>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between text-walnut-light">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-walnut-light">
                  <span>Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
              </div>
              <div className="mt-3 flex items-baseline justify-between border-t border-tan-dark/50 pt-3">
                <span className="font-medium text-ink">Total</span>
                <span className="font-serif text-2xl text-rust">
                  {formatPrice(subtotal)}
                </span>
              </div>
            </div>

            <div className="mt-5 border-t border-tan px-6 py-5">
              <CheckoutPanel onPlaced={setPlaced} />
            </div>

            <div className="border-t border-tan bg-cream/40 px-6 py-5">
              <DirectOrder />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
