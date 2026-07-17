import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PieceCard } from "@/components/commerce/piece-card";
import { ProductDecision } from "@/components/commerce/product-decision";
import { Reveal } from "@/components/motion/reveal";
import { ImageFrame } from "@/components/ui/image-frame";
import { SectionLabel } from "@/components/ui/section-label";
import { getProduct, products } from "@/lib/site-data";

type PiecePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PiecePageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.intent} ${product.material}`,
    openGraph: { title: `${product.name} — INFINITE AURA`, description: product.intent, images: [product.image] },
  };
}

export default async function PiecePage({ params }: PiecePageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const related = products.filter((piece) => piece.slug !== product.slug && piece.collection === product.collection).slice(0, 2);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: [product.image, product.detail],
    description: product.intent,
    brand: { "@type": "Brand", name: "INFINITE AURA" },
    material: product.material,
    offers: { "@type": "Offer", priceCurrency: "GBP", price: product.price, availability: "https://schema.org/InStock" },
  };

  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <section aria-label={`${product.name} portrait`} className="relative min-h-[110svh] overflow-hidden">
        <ImageFrame src={product.image} alt={`${product.name} worn as a sculptural portrait in directional light`} priority className="absolute inset-0" imageClassName="scale-[1.01] object-center" />
        <SectionLabel className="page-gutter absolute bottom-10 left-0 z-10">The Piece — {String(products.indexOf(product) + 1).padStart(3, "0")}</SectionLabel>
      </section>

      <section className="lighting-well section-breath page-gutter mx-auto min-h-[100svh] max-w-content">
        <div className="max-w-5xl md:ml-[8.333%]">
          <SectionLabel>{product.collection.replace("-", " ")}</SectionLabel>
          <h1 className="text-statement mt-8">{product.name}</h1>
          <p className="text-body mt-8 max-w-prose text-bone-dim">{product.intent}</p>
        </div>
      </section>

      <section aria-label="The reveal of detail" className="space-y-[18vh] pb-[18vh]">
        <figure className="page-gutter mx-auto max-w-content md:pr-[16vw]">
          <Reveal>
            <ImageFrame src={product.styled} alt={`${product.name}, showing the weight in motion`} className="aspect-[4/5] md:aspect-[16/10]" />
            <figcaption className="label-micro mt-5 text-bone-dim">The weight in motion</figcaption>
          </Reveal>
        </figure>
        <figure className="page-gutter mx-auto max-w-content md:pl-[34vw]">
          <Reveal>
            <ImageFrame src={product.detail} alt={`Macro detail of ${product.name} fabric and seam`} className="aspect-square" sizes="(min-width: 768px) 58vw, 100vw" />
            <figcaption className="label-micro mt-5 text-bone-dim">The surface · The seam</figcaption>
          </Reveal>
        </figure>
      </section>

      <section aria-labelledby="material-title" className="section-breath lighting-well">
        <div className="page-gutter mx-auto max-w-content">
          <Reveal className="max-w-4xl md:ml-[16.666%]">
            <SectionLabel>The truth of the material</SectionLabel>
            <h2 id="material-title" className="text-statement mt-8">Heavy is honest.</h2>
            <dl className="mt-16 space-y-8 text-body">
              <div className="grid gap-3 border-b border-concrete-700 pb-8 md:grid-cols-[12rem_1fr]"><dt className="label-micro text-bone-dim">Weight</dt><dd>{product.weight}</dd></div>
              <div className="grid gap-3 border-b border-concrete-700 pb-8 md:grid-cols-[12rem_1fr]"><dt className="label-micro text-bone-dim">Material</dt><dd className="max-w-prose text-bone-dim">{product.material}</dd></div>
              <div className="grid gap-3 border-b border-concrete-700 pb-8 md:grid-cols-[12rem_1fr]"><dt className="label-micro text-bone-dim">Origin</dt><dd>{product.origin}</dd></div>
            </dl>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="decision-title" className="section-breath page-gutter mx-auto min-h-[90svh] max-w-content text-center">
        <Reveal>
          <SectionLabel>The quiet decision</SectionLabel>
          <h2 id="decision-title" className="text-statement mt-8">Make room for it.</h2>
          <div className="mt-20"><ProductDecision product={product} /></div>
        </Reveal>
      </section>

      {related.length ? (
        <section aria-labelledby="worn-with" className="section-breath page-gutter mx-auto max-w-content">
          <SectionLabel>Worn With</SectionLabel>
          <h2 id="worn-with" className="sr-only">Worn With</h2>
          <div className="mt-20 grid gap-24 md:grid-cols-12 md:gap-6">
            {related.map((piece, index) => (
              <Reveal key={piece.slug} className={index ? "md:col-span-5 md:col-start-8 md:mt-40" : "md:col-span-5"}><PieceCard product={piece} /></Reveal>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
