import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { getSessionUser } from "@/lib/auth/session";

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const {
    dbOrderId,
    razorpay_order_id: orderId,
    razorpay_payment_id: paymentId,
    razorpay_signature: signature,
  } = body ?? {};

  if (!dbOrderId || !orderId || !paymentId || typeof signature !== "string") {
    return NextResponse.json({ error: "Missing payment details" }, { status: 400 });
  }

  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keySecret) {
    return NextResponse.json(
      { error: "Razorpay is not configured" },
      { status: 500 }
    );
  }

  // The signature proves Razorpay authorised this payment; without checking it
  // a client could mark any order paid.
  const expected = Buffer.from(
    createHmac("sha256", keySecret)
      .update(`${orderId}|${paymentId}`)
      .digest("hex")
  );
  const actual = Buffer.from(signature);

  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  // Only mark paid if this order really belongs to the caller and is still
  // pending — the where clause makes the update idempotent.
  const rows = (await sql`
    update orders
    set status = 'paid',
        razorpay_payment_id = ${paymentId},
        razorpay_signature = ${signature},
        paid_at = now()
    where id = ${dbOrderId}
      and user_id = ${user.id}
      and razorpay_order_id = ${orderId}
      and status <> 'paid'
    returning id
  `) as { id: string }[];

  if (rows.length === 0) {
    // Either not their order, or already marked paid. Distinguish the two so a
    // duplicate callback doesn't surface as an error to the customer.
    const [existing] = (await sql`
      select status from orders
      where id = ${dbOrderId} and user_id = ${user.id}
    `) as { status: string }[];

    if (existing?.status === "paid") {
      return NextResponse.json({ success: true });
    }
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
