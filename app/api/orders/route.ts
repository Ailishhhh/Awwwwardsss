import { NextResponse } from "next/server";
import { getProduct } from "@/lib/site-data";
import { sendWebhook } from "@/lib/server/webhook";

type RequestedLine = { slug?: unknown; size?: unknown; quantity?: unknown };
type OrderRequest = { lines?: RequestedLine[]; delivery?: { name?: string; address?: string; city?: string; postcode?: string; method?: string } };

export async function POST(request: Request) {
  const body = await request.json() as OrderRequest;
  if (!Array.isArray(body.lines) || body.lines.length === 0 || !body.delivery?.name || !body.delivery.address) {
    return NextResponse.json({ received: false }, { status: 400 });
  }

  const lines = body.lines.flatMap((line) => {
    const product = typeof line.slug === "string" ? getProduct(line.slug) : undefined;
    const size = typeof line.size === "string" ? line.size : "";
    const quantity = typeof line.quantity === "number" ? Math.floor(line.quantity) : 0;
    if (!product || !product.sizes.includes(size) || quantity < 1 || quantity > 20) return [];
    return [{ slug: product.slug, name: product.name, size, quantity, unitPrice: product.price }];
  });
  if (lines.length !== body.lines.length) return NextResponse.json({ received: false }, { status: 400 });

  const total = lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
  const orderId = `IA-${new Date().getUTCFullYear()}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const delivered = await sendWebhook(process.env.CHECKOUT_WEBHOOK_URL, { orderId, lines, total, currency: "GBP", delivery: body.delivery });
  if (!delivered) return NextResponse.json({ received: false }, { status: 503 });
  return NextResponse.json({ received: true, orderId }, { status: 201 });
}
