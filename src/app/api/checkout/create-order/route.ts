import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { getSessionUser } from "@/lib/auth/session";
import { getProductBySlug } from "@/lib/products";

type CartLine = { slug: string; qty: number };

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const items: CartLine[] = Array.isArray(body?.items) ? body.items : [];
  const shipping = body?.shipping ?? {};

  if (items.length === 0) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  // Re-price every line server-side — never trust amounts from the client.
  const lines = [];
  for (const line of items) {
    const product = getProductBySlug(line.slug);
    const qty = Number(line.qty);
    if (!product || !Number.isInteger(qty) || qty < 1 || qty > 99) {
      return NextResponse.json(
        { error: `Invalid cart line: ${line.slug}` },
        { status: 400 }
      );
    }
    lines.push({ product, qty });
  }

  const amountInPaise = lines.reduce(
    (sum, { product, qty }) => sum + product.price * 100 * qty,
    0
  );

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
    console.error("Razorpay order failed:", await razorpayRes.text());
    return NextResponse.json(
      { error: "Could not start checkout" },
      { status: 502 }
    );
  }

  const razorpayOrder = (await razorpayRes.json()) as { id: string };

  const [dbOrder] = (await sql`
    insert into orders (
      user_id, razorpay_order_id, amount, currency,
      shipping_name, shipping_address, shipping_city,
      shipping_state, shipping_pincode
    ) values (
      ${user.id}, ${razorpayOrder.id}, ${amountInPaise}, 'INR',
      ${shipping.name ?? null}, ${shipping.address ?? null},
      ${shipping.city ?? null}, ${shipping.state ?? null},
      ${shipping.pincode ?? null}
    )
    returning id
  `) as { id: string }[];

  for (const { product, qty } of lines) {
    await sql`
      insert into order_items (
        order_id, product_slug, product_name, weight, unit_price, qty
      ) values (
        ${dbOrder.id}, ${product.slug}, ${product.name},
        ${product.weight}, ${product.price * 100}, ${qty}
      )
    `;
  }

  return NextResponse.json({
    keyId,
    razorpayOrderId: razorpayOrder.id,
    dbOrderId: dbOrder.id,
    amount: amountInPaise,
    currency: "INR",
  });
}
