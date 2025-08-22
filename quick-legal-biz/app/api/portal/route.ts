import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-06-20",
});

export async function POST() {
  try {
    const returnUrl =
      process.env.NEXT_PUBLIC_APP_URL || p://localhost:3000/account"htt";

    // 👇 Add your live customer ID here
    const session = await stripe.billingPortal.sessions.create({
      customer: "cus_SuDftgjcEaszsp",
      return_url: returnUrl,
    });

    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}