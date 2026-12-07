import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getProductBySlug } from "@/lib/products";

type CartLine = { slug: string; qty: number };

type ShippingDetails = {
  name: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
};

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Online checkout is not available right now — please order on WhatsApp." },
      { status: 503 }
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  // Validate everything from the client: shape, sizes and whole-number
  // quantities. Malformed input gets a 400, never a crash.
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const body = parseOrder(raw);
  if (!body) {
    return NextResponse.json({ error: "Invalid order details" }, { status: 400 });
  }

  // Re-price every line server-side — never trust amounts from the client.
  const lines = body.items.map((line) => ({
    product: getProductBySlug(line.slug)!,
    qty: line.qty,
  }));

  const amountInRupees = lines.reduce(
    (sum, { product, qty }) => sum + product.price * qty,
    0
  );
  const amountInPaise = amountInRupees * 100;

  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    return NextResponse.json(
      { error: "Razorpay is not configured" },
      { status: 500 }
    );
  }

  const razorpayRes = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString(
        "base64"
      )}`,
    },
    body: JSON.stringify({
      amount: amountInPaise,
      currency: "INR",
      receipt: `tulkul_${Date.now()}`,
    }),
  });

  if (!razorpayRes.ok) {
    const detail = await razorpayRes.text();
    return NextResponse.json(
      { error: "Could not create Razorpay order", detail },
      { status: 502 }
    );
  }

  const razorpayOrder = (await razorpayRes.json()) as { id: string };

  const { data: dbOrder, error: orderError } = await supabase
    .from("orders")
    .insert({
      user_id: user.id,
      razorpay_order_id: razorpayOrder.id,
      amount: amountInPaise,
      currency: "INR",
      shipping_name: body.shipping.name,
      shipping_address: body.shipping.address,
      shipping_city: body.shipping.city,
      shipping_state: body.shipping.state,
      shipping_pincode: body.shipping.pincode,
    })
    .select("id")
    .single();

  if (orderError || !dbOrder) {
    return NextResponse.json(
      { error: orderError?.message ?? "Could not save order" },
      { status: 500 }
    );
  }

  const { error: itemsError } = await supabase.from("order_items").insert(
    lines.map(({ product, qty }) => ({
      order_id: dbOrder.id,
      product_slug: product.slug,
      product_name: product.name,
      weight: product.weight,
      unit_price: product.price * 100,
      qty,
    }))
  );

  if (itemsError) {
    return NextResponse.json({ error: itemsError.message }, { status: 500 });
  }

  return NextResponse.json({
    keyId,
    razorpayOrderId: razorpayOrder.id,
    dbOrderId: dbOrder.id,
    amount: amountInPaise,
    currency: "INR",
  });
}

const MAX_LINES = 30;
const MAX_QTY = 50;
const FIELD_LIMITS: Record<keyof ShippingDetails, number> = {
  name: 100,
  address: 300,
  city: 80,
  state: 80,
  pincode: 6,
};

function parseOrder(raw: unknown): { items: CartLine[]; shipping: ShippingDetails } | null {
  if (!raw || typeof raw !== "object") return null;
  const { items, shipping } = raw as { items?: unknown; shipping?: unknown };

  if (!Array.isArray(items) || items.length === 0 || items.length > MAX_LINES) return null;
  const cleanItems: CartLine[] = [];
  for (const line of items) {
    const { slug, qty } = (line ?? {}) as { slug?: unknown; qty?: unknown };
    if (typeof slug !== "string" || !getProductBySlug(slug)) return null;
    if (typeof qty !== "number" || !Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) return null;
    cleanItems.push({ slug, qty });
  }

  if (!shipping || typeof shipping !== "object") return null;
  const cleanShipping = {} as ShippingDetails;
  for (const key of Object.keys(FIELD_LIMITS) as (keyof ShippingDetails)[]) {
    const value = (shipping as Record<string, unknown>)[key];
    if (typeof value !== "string") return null;
    const trimmed = value.trim();
    if (!trimmed || trimmed.length > FIELD_LIMITS[key]) return null;
    cleanShipping[key] = trimmed;
  }
  if (!/^\d{6}$/.test(cleanShipping.pincode)) return null;

  return { items: cleanItems, shipping: cleanShipping };
}
