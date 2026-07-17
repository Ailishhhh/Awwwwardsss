import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const form = await request.formData();
  const email = String(form.get("email") ?? "").trim();
  const message = String(form.get("message") ?? "").trim();
  if (!email.includes("@") || message.length < 2) {
    return NextResponse.json({ received: false }, { status: 400 });
  }
  return NextResponse.json({ received: true }, { status: 202 });
}
