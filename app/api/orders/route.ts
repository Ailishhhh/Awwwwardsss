import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json() as { lines?: unknown[]; delivery?: { name?: string; address?: string } };
  if (!Array.isArray(body.lines) || body.lines.length === 0 || !body.delivery?.name || !body.delivery.address) {
    return NextResponse.json({ received: false }, { status: 400 });
  }
  const orderId = `IA-${new Date().getUTCFullYear()}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  return NextResponse.json({ received: true, orderId }, { status: 201 });
}
