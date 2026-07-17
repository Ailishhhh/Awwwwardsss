import { NextResponse } from "next/server";
import { sendWebhook } from "@/lib/server/webhook";

export async function POST(request: Request) {
  const form = await request.formData();
  const email = String(form.get("email") ?? "").trim();
  const message = String(form.get("message") ?? "").trim();
  if (!email.includes("@") || message.length < 2) {
    return NextResponse.json({ received: false }, { status: 400 });
  }
  const delivered = await sendWebhook(process.env.CONCIERGE_WEBHOOK_URL, { email, message, source: "concierge" });
  return NextResponse.json({ received: Boolean(delivered) }, { status: delivered ? 202 : 503 });
}
