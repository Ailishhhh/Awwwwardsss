"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/providers/cart-provider";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { SectionLabel } from "@/components/ui/section-label";

type Stage = "review" | "delivery" | "payment" | "assurance" | "confirmed";
type Delivery = { name: string; address: string; city: string; postcode: string; method: string };
type Order = { id: string; total: number };

const stageOrder: Stage[] = ["review", "delivery", "payment", "assurance", "confirmed"];

function CompletedLine({ label, detail, onEdit }: { label: string; detail: string; onEdit: () => void }) {
  return (
    <div className="flex items-center justify-between gap-8 border-b border-concrete-700 py-7">
      <div><p className="label-micro text-bone-dim">{label}</p><p className="mt-3 text-sm text-bone-dim/70">{detail}</p></div>
      <button type="button" onClick={onEdit} className="label-micro focus-ring text-bone-dim hover:text-bone">Review</button>
    </div>
  );
}

export function CheckoutExperience() {
  const { lines, count, total, updateQuantity, removeItem, clearCart } = useCart();
  const [stage, setStage] = useState<Stage>("review");
  const [delivery, setDelivery] = useState<Delivery | null>(null);
  const [lastFour, setLastFour] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [orderError, setOrderError] = useState("");
  const activeIndex = stageOrder.indexOf(stage);

  function submitDelivery(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setDelivery({
      name: String(data.get("name")),
      address: String(data.get("address")),
      city: String(data.get("city")),
      postcode: String(data.get("postcode")),
      method: String(data.get("method")),
    });
    setStage("payment");
  }

  function submitPayment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const number = String(new FormData(event.currentTarget).get("card-number") ?? "").replace(/\s/g, "");
    setLastFour(number.slice(-4));
    setStage("assurance");
  }

  async function confirm() {
    setSubmitting(true);
    setOrderError("");
    const orderTotal = total;
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ lines: lines.map(({ slug, size, quantity }) => ({ slug, size, quantity })), delivery }),
    });
    if (response.ok) {
      const data = await response.json() as { orderId: string };
      setOrder({ id: data.orderId, total: orderTotal });
      clearCart();
      setStage("confirmed");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setOrderError("The Passage is not connected yet. Your Bag remains exactly as it was.");
    }
    setSubmitting(false);
  }

  if (stage === "confirmed" && order) {
    return (
      <section className="lighting-well page-gutter flex min-h-[100svh] items-center justify-center py-32 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }} className="max-w-3xl">
          <SectionLabel>Arrival</SectionLabel>
          <h1 className="text-statement mt-8">You are received.</h1>
          <p className="text-body mx-auto mt-8 max-w-prose text-bone-dim">The pieces are being prepared. We will write when they begin their journey to you.</p>
          <div className="mx-auto mt-14 max-w-md border-y border-concrete-700 py-8">
            <div className="flex justify-between"><span className="label-micro text-bone-dim">Order</span><span className="label-micro">{order.id}</span></div>
            <div className="mt-5 flex justify-between"><span className="label-micro text-bone-dim">Held</span><span className="label-micro">£{order.total.toLocaleString("en-GB")}</span></div>
          </div>
          <Link href="/vault" className="invitation-button mt-14 inline-flex min-w-64 items-center justify-center px-8" data-cursor="ENTER">Enter The Vault</Link>
          <p className="mt-12 text-bone-dim">Dress Different. Wear Aura.</p>
        </motion.div>
      </section>
    );
  }

  if (!lines.length) {
    return (
      <section className="lighting-well page-gutter flex min-h-[100svh] items-center justify-center text-center">
        <div><SectionLabel>The Passage</SectionLabel><h1 className="text-statement mt-8">Nothing is waiting to pass through.</h1><Link href="/collections" className="editorial-link label mt-10 inline-flex" data-cursor="ENTER">Enter the Collections</Link></div>
      </section>
    );
  }

  return (
    <div className="page-gutter mx-auto max-w-4xl pb-[18vh] pt-48">
      <SectionLabel>The Passage</SectionLabel>
      <h1 className="text-statement mt-8">Everything is in order.</h1>
      <p className="text-body mt-7 max-w-prose text-bone-dim">A quiet descent from choosing to being received.</p>

      <div className="mt-24">
        {activeIndex > 0 ? <CompletedLine label="The Bag" detail={`${count} ${count === 1 ? "piece" : "pieces"} · £${total.toLocaleString("en-GB")}`} onEdit={() => setStage("review")} /> : null}
        {activeIndex > 1 && delivery ? <CompletedLine label="How you will be received" detail={`${delivery.name} · ${delivery.city} · ${delivery.method}`} onEdit={() => setStage("delivery")} /> : null}
        {activeIndex > 2 ? <CompletedLine label="How you will confirm" detail={`Card held privately · •••• ${lastFour}`} onEdit={() => setStage("payment")} /> : null}
      </div>

      <AnimatePresence mode="wait">
        {stage === "review" ? (
          <motion.section key="review" aria-labelledby="review-title" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.7 }} className="pt-24">
            <h2 id="review-title" className="text-3xl tracking-[-0.02em]">The Bag Review</h2>
            <div className="mt-12">
              {lines.map((line) => (
                <article key={`${line.slug}-${line.size}`} className="grid grid-cols-[112px_1fr] gap-6 border-b border-concrete-700 py-8 md:grid-cols-[160px_1fr] md:gap-10">
                  <div className="relative aspect-[3/4] overflow-hidden bg-concrete-900"><Image src={line.product.image} alt={`${line.product.name} portrait`} fill sizes="160px" className="object-cover grayscale-[30%]" /></div>
                  <div className="flex flex-col justify-between py-2">
                    <div className="flex justify-between gap-6"><div><h3 className="label">{line.product.name}</h3><p className="label-micro mt-4 text-bone-dim">Size {line.size}</p></div><p className="label-micro text-bone-dim">£{(line.product.price * line.quantity).toLocaleString("en-GB")}</p></div>
                    <div className="flex items-center justify-between"><div className="flex items-center gap-3"><button type="button" onClick={() => updateQuantity(line.slug, line.size, line.quantity - 1)} className="focus-ring flex size-9 items-center justify-center" aria-label={`Decrease ${line.product.name} quantity`}><Minus size={14} /></button><span aria-live="polite" className="min-w-5 text-center">{line.quantity}</span><button type="button" onClick={() => updateQuantity(line.slug, line.size, line.quantity + 1)} className="focus-ring flex size-9 items-center justify-center" aria-label={`Increase ${line.product.name} quantity`}><Plus size={14} /></button></div><button type="button" onClick={() => removeItem(line.slug, line.size)} className="label-micro focus-ring text-bone-dim">Remove</button></div>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-12 flex items-end justify-between"><p className="label-micro text-bone-dim">Total</p><p className="text-3xl" aria-live="polite">£{total.toLocaleString("en-GB")}</p></div>
            <button type="button" onClick={() => setStage("delivery")} className="invitation-button mt-14 w-full">Continue</button>
          </motion.section>
        ) : null}

        {stage === "delivery" ? (
          <motion.section key="delivery" aria-labelledby="delivery-title" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.7 }} className="pt-24">
            <h2 id="delivery-title" className="text-3xl tracking-[-0.02em]">How You Will Be Received</h2>
            <form onSubmit={submitDelivery} className="mt-14 space-y-10">
              <label className="checkout-field"><span>Name</span><input name="name" required autoComplete="name" defaultValue={delivery?.name} /></label>
              <label className="checkout-field"><span>Address</span><input name="address" required autoComplete="street-address" defaultValue={delivery?.address} /></label>
              <div className="grid gap-10 md:grid-cols-2"><label className="checkout-field"><span>City</span><input name="city" required autoComplete="address-level2" defaultValue={delivery?.city} /></label><label className="checkout-field"><span>Postcode</span><input name="postcode" required autoComplete="postal-code" defaultValue={delivery?.postcode} /></label></div>
              <fieldset className="pt-6"><legend className="label-micro mb-7 text-bone-dim">The way it arrives</legend><label className="flex cursor-pointer items-start justify-between gap-8 border-b border-concrete-700 py-6"><span><span className="block">Attended delivery</span><span className="label-micro mt-3 block text-bone-dim">2–4 working days</span></span><span className="flex items-center gap-5"><span className="label-micro">Complimentary</span><input type="radio" name="method" value="Attended delivery" defaultChecked className="accent-[#EAE6DD]" /></span></label><label className="flex cursor-pointer items-start justify-between gap-8 border-b border-concrete-700 py-6"><span><span className="block">London reception</span><span className="label-micro mt-3 block text-bone-dim">Collected by appointment</span></span><input type="radio" name="method" value="London reception" className="accent-[#EAE6DD]" /></label></fieldset>
              <button type="submit" className="invitation-button w-full">Continue</button>
            </form>
          </motion.section>
        ) : null}

        {stage === "payment" ? (
          <motion.section key="payment" aria-labelledby="payment-title" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.7 }} className="pt-24">
            <h2 id="payment-title" className="text-3xl tracking-[-0.02em]">How You Will Confirm</h2>
            <p className="mt-6 text-sm leading-relaxed text-bone-dim">Your payment details are held only for confirmation and are never included in the order record.</p>
            <form onSubmit={submitPayment} className="mt-14 space-y-10">
              <label className="checkout-field"><span>Name on the card</span><input name="card-name" required autoComplete="cc-name" /></label>
              <label className="checkout-field"><span>Card number</span><input name="card-number" required inputMode="numeric" autoComplete="cc-number" pattern="[0-9 ]{15,23}" placeholder="0000 0000 0000 0000" /></label>
              <div className="grid grid-cols-2 gap-10"><label className="checkout-field"><span>Expires</span><input name="expiry" required autoComplete="cc-exp" placeholder="MM / YY" /></label><label className="checkout-field"><span>Security</span><input name="cvc" required inputMode="numeric" autoComplete="cc-csc" pattern="[0-9]{3,4}" placeholder="000" /></label></div>
              <button type="submit" className="invitation-button w-full">Review</button>
            </form>
          </motion.section>
        ) : null}

        {stage === "assurance" ? (
          <motion.section key="assurance" aria-labelledby="assurance-title" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }} className="py-32 text-center">
            <SectionLabel>The Assurance</SectionLabel>
            <h2 id="assurance-title" className="text-statement mt-8">The pieces are ready.</h2>
            <p className="text-body mx-auto mt-7 max-w-prose text-bone-dim">They will be received by {delivery?.name} through {delivery?.method.toLowerCase()}.</p>
            <div className="mx-auto mt-12 max-w-md border-y border-concrete-700 py-7"><div className="flex justify-between"><span className="label-micro text-bone-dim">The total</span><span className="label">£{total.toLocaleString("en-GB")}</span></div></div>
            <MagneticButton type="button" onClick={confirm} disabled={submitting} data-cursor="IT'S YOURS" className="mt-14 w-full max-w-xl disabled:opacity-40">{submitting ? "Receiving" : "It's Yours"}</MagneticButton>
            <p className="label-micro mx-auto mt-6 min-h-4 max-w-xl text-bone-dim" role="status">{orderError}</p>
          </motion.section>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
