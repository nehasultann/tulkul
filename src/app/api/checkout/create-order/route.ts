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

  const body = (await request.json()) as {
    items: CartLine[];
    shipping: ShippingDetails;
  };

  if (!body.items?.length) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  // Re-price every line server-side — never trust amounts from the client.
  const lines = body.items.map((line) => {
    const product = getProductBySlug(line.slug);
    if (!product || line.qty < 1) {
      throw new Error(`Invalid cart line: ${line.slug}`);
    }
    return { product, qty: line.qty };
  });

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
