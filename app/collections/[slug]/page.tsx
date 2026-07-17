import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PieceCard } from "@/components/commerce/piece-card";
import { Reveal } from "@/components/motion/reveal";
import { ImageFrame } from "@/components/ui/image-frame";
import { SectionLabel } from "@/components/ui/section-label";
import { collections, getCollection, getCollectionProducts } from "@/lib/site-data";

type CollectionPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return collections.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return {};
  return {
    title: `${collection.name} Collection`,
    description: collection.ethos,
    openGraph: { title: `${collection.name} — INFINITE AURA`, description: collection.ethos, images: [collection.image] },
  };
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();
  const pieces = getCollectionProducts(slug);
  const next = getCollection(collection.next) ?? collections[0];

  return (
    <main id="main-content">
      <section className="lighting-well page-gutter relative mx-auto flex min-h-[100svh] max-w-content items-end pb-[16vh] pt-32">
        <div className="max-w-5xl">
          <SectionLabel>Room {collection.index} / 03</SectionLabel>
          <h1 className="text-monument mt-8">{collection.name}</h1>
          <p className="text-body mt-8 max-w-prose text-bone-dim">{collection.ethos}</p>
        </div>
        <div aria-hidden="true" className="absolute bottom-8 left-1/2 h-14 w-px bg-gradient-to-b from-bone/50 to-transparent" />
      </section>

      <section aria-label={`${collection.name} overture`} className="relative min-h-[115svh] overflow-hidden">
        <ImageFrame src={collection.overture} alt={`The defining atmosphere of the ${collection.name} room`} priority className="absolute inset-0" imageClassName="scale-[1.02]" />
      </section>

      <section aria-labelledby="pieces-heading" className="section-breath page-gutter mx-auto max-w-content">
        <div className="mb-32 md:mb-48">
          <SectionLabel>The Pieces</SectionLabel>
          <h2 id="pieces-heading" className="text-statement mt-8 max-w-3xl">Portraits from the room.</h2>
        </div>
        <div className="grid gap-y-40 md:grid-cols-12 md:gap-x-6 md:gap-y-64">
          {pieces.map((piece, index) => (
            <Reveal key={piece.slug} className={`${index % 3 === 0 ? "md:col-span-5" : index % 3 === 1 ? "md:col-span-4 md:col-start-8 md:mt-48" : "md:col-span-5 md:col-start-3"}`}>
              <PieceCard product={piece} priority={index === 0} />
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-label="The interval" className="lighting-well flex min-h-[100svh] items-center justify-center">
        <p className="label-micro text-concrete-500">— Room {collection.index} —</p>
      </section>

      <section aria-labelledby="next-room" className="relative min-h-[100svh] overflow-hidden">
        <ImageFrame src={next.image} alt={`Passage into the ${next.name} collection`} className="absolute inset-0 opacity-70 transition-opacity duration-700 hover:opacity-100" />
        <div className="page-gutter relative z-10 mx-auto flex min-h-[100svh] max-w-content items-end pb-[14vh]">
          <Reveal>
            <SectionLabel>Enter the next room</SectionLabel>
            <h2 id="next-room" className="text-statement mt-7">{next.name}</h2>
            <Link href={`/collections/${next.slug}`} className="editorial-link label mt-9 inline-flex" data-cursor="ENTER">Continue</Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
