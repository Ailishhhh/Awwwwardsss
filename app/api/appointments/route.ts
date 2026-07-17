import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const form = await request.formData();
  const required = ["name", "email", "date", "time"];
  const missing = required.some((key) => !String(form.get(key) ?? "").trim());
  if (missing || !String(form.get("email")).includes("@")) {
    return NextResponse.json({ received: false }, { status: 400 });
  }
  return NextResponse.json({ received: true }, { status: 202 });
}
