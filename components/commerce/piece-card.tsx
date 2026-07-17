import Link from "next/link";
import { ImageFrame } from "@/components/ui/image-frame";
import type { Product } from "@/lib/site-data";

export function PieceCard({ product, className = "", priority = false }: { product: Product; className?: string; priority?: boolean }) {
  return (
    <article className={`piece-card group ${className}`}>
      <Link href={`/pieces/${product.slug}`} className="block focus:outline-none focus-visible:ring-1 focus-visible:ring-bone" data-cursor="VIEW">
        <ImageFrame
          src={product.image}
          alt={`${product.name}, ${product.intent.toLowerCase()}`}
          priority={priority}
          className="aspect-[3/4]"
          imageClassName="group-hover:scale-[1.03]"
          sizes="(min-width: 1024px) 42vw, (min-width: 768px) 50vw, 100vw"
        />
        <div className="mt-6 flex items-start justify-between gap-6">
          <div>
            <h2 className="label text-bone">{product.name}</h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-bone-dim/70">{product.intent}</p>
          </div>
          <p className="label-micro shrink-0 text-bone-dim/60">{product.priceLabel}</p>
        </div>
      </Link>
    </article>
  );
}
