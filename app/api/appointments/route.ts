import { NextResponse } from "next/server";
import { sendWebhook } from "@/lib/server/webhook";

export async function POST(request: Request) {
  const form = await request.formData();
  const payload = {
    name: String(form.get("name") ?? "").trim(),
    email: String(form.get("email") ?? "").trim(),
    date: String(form.get("date") ?? "").trim(),
    time: String(form.get("time") ?? "").trim(),
    source: "appointment",
  };
  if (!payload.name || !payload.email.includes("@") || !payload.date || !payload.time) {
    return NextResponse.json({ received: false }, { status: 400 });
  }
  const delivered = await sendWebhook(process.env.APPOINTMENTS_WEBHOOK_URL, payload);
  return NextResponse.json({ received: Boolean(delivered) }, { status: delivered ? 202 : 503 });
}
