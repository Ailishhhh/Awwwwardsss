"use client";

import { useState } from "react";
import { useCart } from "@/components/providers/cart-provider";

export function VaultActions({ slug, defaultSize = "M" }: { slug: string; defaultSize?: string }) {
  const { addItem } = useCart();
  const [moved, setMoved] = useState(false);
  return (
    <div className="mt-5">
      <button
        type="button"
        onClick={() => { addItem(slug, defaultSize); setMoved(true); }}
        className="label-micro focus-ring text-bone-dim transition-colors hover:text-bone"
        data-cursor="MOVE TO BAG"
      >
        {moved ? "Held in the Bag" : "Move to the Bag"}
      </button>
      <p className="sr-only" aria-live="polite">{moved ? "The piece was moved to the Bag." : ""}</p>
    </div>
  );
}
