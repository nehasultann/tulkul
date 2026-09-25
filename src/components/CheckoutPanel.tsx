"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { useCart } from "@/components/CartProvider";
import { formatPrice } from "@/lib/format";
import PhoneAuth from "@/components/PhoneAuth";

type Status = "idle" | "loading" | "success" | "error";

type SessionUser = { id: string; phone: string; name: string | null };

export default function CheckoutPanel() {
  const { items, subtotal, clear } = useCart();
  const [user, setUser] = useState<SessionUser | null | undefined>(undefined);
  const [shipping, setShipping] = useState({
    name: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  // Bumped after a successful login to re-read the session.
  const [authTick, setAuthTick] = useState(0);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();
        if (!cancelled) setUser(data.user ?? null);
      } catch {
        if (!cancelled) setUser(null);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [authTick]);

  const shippingComplete =
    shipping.name && shipping.address && shipping.city && shipping.state && shipping.pincode;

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
        prefill: { name: shipping.name, contact: user?.phone },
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
          clear();
          setStatus("success");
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

  if (status === "success") {
    return (
      <div className="text-center">
        <h2 className="font-serif text-2xl text-ink">Order placed</h2>
        <p className="mt-2 text-sm text-walnut-light">
          Thank you — we&apos;ll text you when it ships.
        </p>
      </div>
    );
  }

  const field =
    "w-full rounded-xl border border-tan-dark bg-cream/50 px-3.5 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-walnut-light focus:border-rust";

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

      {user === undefined ? (
        <div className="h-9 animate-pulse rounded-xl bg-tan/50" />
      ) : !user ? (
        <PhoneAuth onAuthenticated={() => setAuthTick((n) => n + 1)} />
      ) : (
        <div>
          <div className="flex items-baseline justify-between">
            <h2 className="font-serif text-xl text-ink">Shipping details</h2>
            {user.phone && (
              <span className="text-xs text-walnut-light">{user.phone}</span>
            )}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <input
              placeholder="Full name"
              autoComplete="name"
              value={shipping.name}
              onChange={(e) => setShipping({ ...shipping, name: e.target.value })}
              className={`col-span-2 ${field}`}
            />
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
            onClick={payWithRazorpay}
            disabled={!shippingComplete || status === "loading" || items.length === 0}
            className="mt-4 w-full rounded-full bg-rust px-6 py-3 text-sm font-medium uppercase tracking-wider text-cream transition-colors hover:bg-rust-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === "loading" ? "Starting…" : `Pay ${formatPrice(subtotal)}`}
          </button>
        </div>
      )}
    </>
  );
}
