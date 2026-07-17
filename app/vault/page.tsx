import type { Metadata } from "next";
import Link from "next/link";
import { DetailsForm } from "@/components/vault/details-form";
import { VaultActions } from "@/components/vault/vault-actions";
import { Reveal } from "@/components/motion/reveal";
import { ImageFrame } from "@/components/ui/image-frame";
import { SectionLabel } from "@/components/ui/section-label";
import { products } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "The Vault",
  description: "Your private room for pieces kept, pieces owned, and the details that receive them.",
  robots: { index: false, follow: false },
};

const kept = [products[0], products[4], products[7]];
const owned = [products[1], products[3]];

export default function VaultPage() {
  return (
    <main id="main-content">
      <section className="lighting-well page-gutter mx-auto flex min-h-[90svh] max-w-content items-end pb-[16vh] pt-32">
        <div>
          <SectionLabel>The Vault</SectionLabel>
          <h1 className="text-statement mt-8">Welcome back.</h1>
          <p className="text-body mt-5 text-bone-dim">Aura Member</p>
        </div>
      </section>

      <section aria-labelledby="kept-title" className="section-breath page-gutter mx-auto max-w-content">
        <SectionLabel>Private chamber 01</SectionLabel>
        <h2 id="kept-title" className="text-statement mt-8">Kept</h2>
        <p className="text-body mt-6 max-w-prose text-bone-dim">Pieces you are considering making part of who you are.</p>
        <div className="mt-24 grid gap-y-32 md:grid-cols-12 md:gap-x-6">
          {kept.map((piece, index) => (
            <Reveal key={piece.slug} className={`${index === 0 ? "md:col-span-5" : index === 1 ? "md:col-span-4 md:col-start-8 md:mt-40" : "md:col-span-5 md:col-start-3 md:mt-16"}`}>
              <article className="group">
                <Link href={`/pieces/${piece.slug}`} data-cursor="VIEW">
                  <ImageFrame src={piece.image} alt={`${piece.name} kept in your private collection`} className="aspect-[3/4]" imageClassName="group-hover:scale-[1.03]" sizes="(min-width: 768px) 42vw, 100vw" />
                  <div className="mt-5 flex justify-between gap-5"><h3 className="label">{piece.name}</h3><p className="label-micro text-bone-dim">{piece.priceLabel}</p></div>
                </Link>
                <VaultActions slug={piece.slug} />
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="owned-title" className="section-breath border-y border-concrete-700/60 bg-void-deep">
        <div className="page-gutter mx-auto max-w-content">
          <SectionLabel>Private chamber 02</SectionLabel>
          <h2 id="owned-title" className="text-statement mt-8">Your Pieces</h2>
          <div className="mt-24 grid gap-20 md:grid-cols-2">
            {owned.map((piece, index) => (
              <Reveal key={piece.slug} delay={index * 0.1}>
                <article className="grid grid-cols-[120px_1fr] gap-7 border-b border-concrete-700 pb-8 md:grid-cols-[180px_1fr]">
                  <ImageFrame src={piece.image} alt={`${piece.name}, owned piece`} className="aspect-[3/4]" sizes="180px" />
                  <div className="flex flex-col justify-between py-2">
                    <div><h3 className="label">{piece.name}</h3><p className="label-micro mt-4 text-bone-dim">Received {index ? "12.09.2025" : "04.03.2026"} · IA-00{21 + index}</p></div>
                    <button type="button" className="label-micro focus-ring w-fit text-bone-dim">View order</button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="details-title" className="section-breath page-gutter mx-auto max-w-content">
        <SectionLabel>Private chamber 03</SectionLabel>
        <h2 id="details-title" className="text-statement mt-8">Your Details</h2>
        <div className="mt-20"><DetailsForm /></div>
      </section>
    </main>
  );
}
