"use client";

import { useState } from "react";
import Script from "next/script";
import { useCart } from "@/components/CartProvider";
import { formatPrice } from "@/lib/format";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/contact";
import type { CartItem } from "@/components/CartProvider";

// Online payment (Razorpay) needs the OTP login, which is switched off for now.
// Set this to true — and restore the login gate — to bring the Pay button back.
const ONLINE_PAYMENT_ENABLED = false;

type Shipping = {
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
};

export type PlacedOrder = {
  ref: string;
  paymentId?: string;
  items: CartItem[];
  total: number;
  shipping: Shipping;
  paid: boolean;
};

function orderMessage(o: PlacedOrder) {
  return [
    o.paid
      ? `Hello Tul Kul! I've just placed an order (paid online).`
      : `Hello Tul Kul! I'd like to place this order:`,
    "",
    o.paid ? `Order ref: ${o.ref}` : null,
    o.paymentId ? `Payment ID: ${o.paymentId}` : null,
    o.paid ? "" : null,
    ...o.items.map(
      (i) => `• ${i.name} (${i.weight}) × ${i.qty} — ${formatPrice(i.price * i.qty)}`
    ),
    "",
    `Total: ${formatPrice(o.total)}${o.paid ? " (paid)" : ""}`,
    "",
    "Ship to:",
    o.shipping.name,
    o.shipping.address,
    `${o.shipping.city}, ${o.shipping.state} — ${o.shipping.pincode}`,
    `Phone: +91 ${o.shipping.phone}`,
  ]
    .filter((l) => l !== null)
    .join("\n");
}

type Status = "idle" | "loading" | "error";

export function OrderPlaced({ placed }: { placed: PlacedOrder }) {
    return (
      <div className="text-center">
        <div className="animate-pop-in mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366]/15">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#1da851" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path className="animate-draw-check" d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
        <h2 className="mt-4 font-serif text-2xl text-ink">
          {placed.paid ? "Order placed — thank you!" : "Almost done!"}
        </h2>
        <p className="mt-2 text-sm text-walnut-light">
          {placed.paid
            ? "Your payment went through. Send us your order on WhatsApp so we can confirm it and share tracking with you."
            : "Your order has been prepared in WhatsApp — just press send and we'll confirm it and share payment details."}
        </p>
        {placed.paid && (
          <p className="mt-3 text-xs uppercase tracking-[0.2em] text-label">Ref · {placed.ref}</p>
        )}
        <a
          href={whatsappUrl(orderMessage(placed))}
          target="_blank"
          rel="noopener noreferrer"
          className="animate-wa-pulse mt-5 flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-medium uppercase tracking-wider text-white transition-transform hover:-translate-y-0.5"
        >
          <WhatsAppIcon size={18} />
          {placed.paid ? "Send order on WhatsApp" : "Open WhatsApp chat"}
        </a>
        <p className="mt-2 text-xs text-walnut-light">Chat with us at {WHATSAPP_DISPLAY}</p>
      </div>
    );
}

export default function CheckoutPanel({ onPlaced }: { onPlaced: (order: PlacedOrder) => void }) {
  const { items, subtotal, clear } = useCart();
  const [shipping, setShipping] = useState<Shipping>({
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);


  const shippingComplete =
    shipping.name &&
    shipping.phone.length === 10 &&
    shipping.address && shipping.city && shipping.state && shipping.pincode;

  async function payWithRazorpay() {
    setStatus("loading");
    setError(null);

    try {
      const createRes = await fetch("/api/checkout/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ slug: i.slug, qty: i.qty })),
          shipping,
        }),
      });
      const order = await createRes.json();
      if (!createRes.ok) throw new Error(order.error ?? "Could not start checkout");

      const razorpay = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: "Tul Kul",
        description: "Order from the valley",
        order_id: order.razorpayOrderId,
        prefill: { name: shipping.name, contact: `+91${shipping.phone}` },
        theme: { color: "#8f3a24" },
        handler: async (response) => {
          const verifyRes = await fetch("/api/checkout/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              dbOrderId: order.dbOrderId,
              ...response,
            }),
          });
          const result = await verifyRes.json();
          if (!verifyRes.ok) {
            setStatus("error");
            setError(result.error ?? "Payment verification failed");
            return;
          }
          onPlaced({
            ref: String(order.dbOrderId).slice(0, 8).toUpperCase(),
            paymentId: response.razorpay_payment_id,
            items: [...items],
            total: subtotal,
            shipping: { ...shipping },
            paid: true,
          });
          clear();
        },
        modal: {
          ondismiss: () => setStatus("idle"),
        },
      });
      razorpay.open();
      setStatus("idle");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  function placeOnWhatsApp() {
    const o: PlacedOrder = {
      ref: "",
      items: [...items],
      total: subtotal,
      shipping: { ...shipping },
      paid: false,
    };
    // Opened synchronously from the click so popup blockers allow it.
    window.open(whatsappUrl(orderMessage(o)), "_blank", "noopener,noreferrer");
    onPlaced(o);
  }


  const field =
    "w-full rounded-xl border border-tan-dark bg-cream/50 px-3.5 py-2.5 text-base text-ink sm:text-sm outline-none transition-colors placeholder:text-walnut-light focus:border-rust";

  return (
    <>
      {ONLINE_PAYMENT_ENABLED && (
        <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      )}

      <div>
          <h2 className="font-serif text-xl text-ink">Shipping details</h2>

          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <input
              placeholder="Full name"
              autoComplete="name"
              value={shipping.name}
              onChange={(e) => setShipping({ ...shipping, name: e.target.value })}
              className={`col-span-2 ${field}`}
            />
            <label className={`col-span-2 flex cursor-text items-center gap-2 ${field}`}>
              <span className="text-walnut-light">+91</span>
              <input
                placeholder="Mobile number"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={10}
                value={shipping.phone}
                onChange={(e) =>
                  setShipping({ ...shipping, phone: e.target.value.replace(/\D/g, "") })
                }
                className="min-w-0 flex-1 bg-transparent py-1 outline-none placeholder:text-walnut-light"
              />
            </label>
            <input
              placeholder="Address"
              autoComplete="street-address"
              value={shipping.address}
              onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
              className={`col-span-2 ${field}`}
            />
            <input
              placeholder="City"
              autoComplete="address-level2"
              value={shipping.city}
              onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
              className={field}
            />
            <input
              placeholder="State"
              autoComplete="address-level1"
              value={shipping.state}
              onChange={(e) => setShipping({ ...shipping, state: e.target.value })}
              className={field}
            />
            <input
              placeholder="Pincode"
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={6}
              value={shipping.pincode}
              onChange={(e) =>
                setShipping({
                  ...shipping,
                  pincode: e.target.value.replace(/\D/g, ""),
                })
              }
              className={field}
            />
          </div>

          {error && <p className="mt-2.5 text-xs text-rust">{error}</p>}

          <button
            type="button"
            onClick={placeOnWhatsApp}
            disabled={!shippingComplete || items.length === 0}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium uppercase tracking-wider text-white transition-all hover:-translate-y-0.5 hover:bg-[#1da851] hover:shadow-[0_10px_24px_rgba(37,211,102,0.35)] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none"
          >
            <WhatsAppIcon size={17} />
            Place order · {formatPrice(subtotal)}
          </button>

          {ONLINE_PAYMENT_ENABLED && (
            <button
              type="button"
              onClick={payWithRazorpay}
              disabled={!shippingComplete || status === "loading" || items.length === 0}
              className="mt-2.5 w-full rounded-full bg-rust px-6 py-3 text-sm font-medium uppercase tracking-wider text-cream transition-colors hover:bg-rust-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === "loading" ? "Starting…" : `Pay online ${formatPrice(subtotal)}`}
            </button>
          )}

          {!shippingComplete ? (
            <p className="mt-2 text-center text-[11px] text-walnut-light">Fill in your details to place the order.</p>
          ) : (
            <p className="mt-2 text-center text-[11px] text-walnut-light">Opens WhatsApp with your order — just press send.</p>
          )}
      </div>
    </>
  );
}
