import { NextResponse } from "next/server";
import { sendWebhook } from "@/lib/server/webhook";

export async function POST(request: Request) {
  const form = await request.formData();
  const email = String(form.get("email") ?? "").trim();
  if (!email.includes("@")) return NextResponse.json({ received: false }, { status: 400 });
  const delivered = await sendWebhook(process.env.CORRESPONDENCE_WEBHOOK_URL, { email, source: "correspondence" });
  return NextResponse.json({ received: Boolean(delivered) }, { status: delivered ? 202 : 503 });
}
