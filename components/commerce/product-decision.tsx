"use client";

import { useState } from "react";
import { useCart } from "@/components/providers/cart-provider";
import { MagneticButton } from "@/components/ui/magnetic-button";
import type { Product } from "@/lib/site-data";

export function ProductDecision({ product }: { product: Product }) {
  const [size, setSize] = useState(product.sizes.includes("M") ? "M" : product.sizes[0]);
  const [message, setMessage] = useState("");
  const { addItem } = useCart();

  function add() {
    addItem(product.slug, size);
    setMessage(`${product.name}, size ${size}, is now in the Bag.`);
  }

  return (
    <div className="mx-auto max-w-xl text-center">
      <fieldset>
        <legend className="label-micro mb-8 text-bone-dim">Choose your size</legend>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
          {product.sizes.map((option) => (
            <label key={option} className="group relative cursor-pointer">
              <input type="radio" name={`size-${product.slug}`} value={option} checked={size === option} onChange={() => setSize(option)} className="peer sr-only" />
              <span className="label block min-w-7 py-3 text-bone-dim transition-colors peer-checked:text-bone peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-bone">
                {option}
              </span>
              <span className="absolute inset-x-0 bottom-1 h-px origin-right scale-x-0 bg-bone transition-transform duration-500 ease-settle group-hover:origin-left group-hover:scale-x-100 peer-checked:scale-x-100" aria-hidden="true" />
            </label>
          ))}
        </div>
      </fieldset>
      <MagneticButton type="button" onClick={add} data-cursor="MAKE IT YOURS" className="mt-14 w-full">Make it Yours</MagneticButton>
      <p className="label-micro mt-7 text-bone-dim">{product.priceLabel} · Taxes included</p>
      <p className="sr-only" aria-live="polite">{message}</p>
    </div>
  );
}
