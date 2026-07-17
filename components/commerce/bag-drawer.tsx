"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/providers/cart-provider";

export function BagDrawer() {
  const { isOpen, closeBag, lines, count, total, removeItem, updateQuantity } = useCart();
  const panelRef = useRef<HTMLElement>(null);
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const update = () => setDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    const shell = document.getElementById("site-shell");
    shell?.setAttribute("inert", "");
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>("button")?.focus(), 150);
    function keydown(event: KeyboardEvent) {
      if (event.key === "Escape") closeBag();
      if (event.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>("a, button"));
      if (!items.length) return;
      if (event.shiftKey && document.activeElement === items[0]) {
        event.preventDefault();
        items.at(-1)?.focus();
      } else if (!event.shiftKey && document.activeElement === items.at(-1)) {
        event.preventDefault();
        items[0].focus();
      }
    }
    document.addEventListener("keydown", keydown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
      shell?.removeAttribute("inert");
      document.removeEventListener("keydown", keydown);
      previous?.focus();
    };
  }, [closeBag, isOpen]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-[75]">
          <motion.button
            aria-label="Close the Bag"
            className="absolute inset-0 bg-void/60"
            onClick={closeBag}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="bag-title"
            className="absolute bottom-0 right-0 flex max-h-[92svh] w-full flex-col border-t border-concrete-700 bg-void-deep md:bottom-auto md:top-0 md:h-full md:max-h-none md:max-w-[560px] md:border-l md:border-t-0"
            initial={{ y: desktop ? 0 : "100%", x: desktop ? "100%" : 0 }}
            animate={{ y: 0, x: 0 }}
            exit={{ y: desktop ? 0 : "100%", x: desktop ? "100%" : 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-start justify-between border-b border-concrete-700 px-5 py-8 md:px-12 md:py-12">
              <div>
                <h2 id="bag-title" className="text-3xl tracking-[-0.02em]">The Bag</h2>
                <p className="label-micro mt-3 text-bone-dim">{count} {count === 1 ? "piece" : "pieces"}</p>
              </div>
              <button type="button" onClick={closeBag} data-cursor="CLOSE" className="focus-ring flex size-11 items-center justify-center" aria-label="Close the Bag">
                <X size={18} strokeWidth={1} />
              </button>
            </div>

            {lines.length ? (
              <>
                <div className="flex-1 overflow-y-auto px-5 md:px-12">
                  {lines.map((line) => (
                    <motion.article layout key={`${line.slug}-${line.size}`} className="grid grid-cols-[96px_1fr] gap-5 border-b border-concrete-700 py-8 md:grid-cols-[120px_1fr]">
                      <div className="relative aspect-[3/4] overflow-hidden bg-concrete-900">
                        <Image src={line.product.image} alt={`${line.product.name} portrait`} fill sizes="120px" className="object-cover grayscale-[30%]" />
                      </div>
                      <div className="flex min-w-0 flex-col justify-between py-1">
                        <div>
                          <Link href={`/pieces/${line.slug}`} onClick={closeBag} className="label focus-ring" data-cursor="VIEW">{line.product.name}</Link>
                          <p className="label-micro mt-3 text-bone-dim">Size {line.size} · {line.product.priceLabel}</p>
                        </div>
                        <div className="mt-6 flex items-center justify-between">
                          <div className="flex items-center gap-3" aria-label={`Quantity for ${line.product.name}`}>
                            <button type="button" onClick={() => updateQuantity(line.slug, line.size, line.quantity - 1)} className="focus-ring flex size-8 items-center justify-center" aria-label={`Decrease ${line.product.name} quantity`}><Minus size={13} /></button>
                            <span className="min-w-4 text-center text-xs" aria-live="polite">{line.quantity}</span>
                            <button type="button" onClick={() => updateQuantity(line.slug, line.size, line.quantity + 1)} className="focus-ring flex size-8 items-center justify-center" aria-label={`Increase ${line.product.name} quantity`}><Plus size={13} /></button>
                          </div>
                          <button type="button" onClick={() => removeItem(line.slug, line.size)} className="label-micro focus-ring text-bone-dim transition-colors hover:text-bone" data-cursor="REMOVE">Remove</button>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
                <div className="border-t border-concrete-700 px-5 py-8 md:px-12 md:py-10">
                  <div className="flex items-end justify-between">
                    <p className="label-micro text-bone-dim">Total</p>
                    <p className="text-3xl tracking-[-0.02em]" aria-live="polite">£{total.toLocaleString("en-GB")}</p>
                  </div>
                  <p className="label-micro mt-3 text-bone-dim/80">Delivery is arranged in the Passage</p>
                  <Link href="/checkout" onClick={closeBag} className="invitation-button mt-10 flex w-full items-center justify-center" data-cursor="REVIEW">Review the Bag</Link>
                  <button type="button" onClick={closeBag} className="label-micro focus-ring mt-6 w-full text-center text-bone-dim">Keep looking</button>
                </div>
              </>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center px-8 py-24 text-center">
                <p className="text-body text-bone-dim">Nothing kept yet.</p>
                <Link href="/collections" onClick={closeBag} className="editorial-link mt-8" data-cursor="ENTER">Enter the Collections</Link>
              </div>
            )}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
