import type { Metadata } from "next";
import Link from "next/link";
import { AtmosphereLoader } from "@/components/atmosphere/atmosphere-loader";
import { PhilosophySequence } from "@/components/home/philosophy-sequence";
import { Threshold } from "@/components/home/threshold";
import { Reveal, MaskedLine } from "@/components/motion/reveal";
import { EditorialLink } from "@/components/ui/editorial-link";
import { ImageFrame } from "@/components/ui/image-frame";
import { SectionLabel } from "@/components/ui/section-label";
import { collections, products, worldImages } from "@/lib/site-data";

export const metadata: Metadata = {
  title: { absolute: "INFINITE AURA — Dress Different. Wear Aura." },
  description: "Enter INFINITE AURA. Heavy silhouettes, deliberate form, and clothing made for taking up space.",
};

const worldTiles = [
  products[2],
  products[0],
  products[4],
  products[1],
  products[5],
  products[3],
];

export default function HomePage() {
  return (
    <main id="main-content">
      <Threshold />

      <section aria-labelledby="hero-title" className="relative min-h-[110svh] overflow-hidden">
        <ImageFrame
          src={worldImages.hero}
          alt="Androgynous figure in an oversized dark silhouette emerging from a concrete shadow"
          priority
          className="absolute inset-0"
          imageClassName="object-[62%_center] scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent" aria-hidden="true" />
        <div className="page-gutter relative z-10 mx-auto flex min-h-[100svh] max-w-content items-end pb-[14vh]">
          <div className="max-w-6xl">
            <SectionLabel className="mb-7">Collection 001 — Presence</SectionLabel>
            <h2 id="hero-title" className="text-monument max-w-5xl">
              <MaskedLine>Wear the space</MaskedLine>
              <MaskedLine delay={0.12} className="text-bone-dim">around you.</MaskedLine>
            </h2>
          </div>
        </div>
      </section>

      <section aria-label="Descent" className="lighting-well relative h-[140svh] overflow-hidden">
        <div className="absolute inset-0 opacity-60" aria-hidden="true"><AtmosphereLoader /></div>
        <div className="absolute left-1/2 top-[12%] h-[74%] w-px bg-gradient-to-b from-transparent via-concrete-500/40 to-bone/20" aria-hidden="true" />
        <p className="label-micro absolute left-1/2 top-1/2 -translate-x-1/2 text-concrete-500">— 002 —</p>
      </section>

      <PhilosophySequence />

      <section aria-labelledby="collections-title" className="section-breath">
        <div className="page-gutter mx-auto mb-32 max-w-content md:mb-48">
          <SectionLabel>05 — The Rooms</SectionLabel>
          <Reveal className="mt-8 max-w-3xl">
            <h2 id="collections-title" className="text-statement">Choose the temperature of the room.</h2>
          </Reveal>
        </div>
        <div className="collection-gateways space-y-[18vh]">
          {collections.map((collection, index) => (
            <Link
              key={collection.slug}
              href={`/collections/${collection.slug}`}
              data-cursor="ENTER"
              className="gateway group relative block min-h-[88svh] overflow-hidden"
            >
              <ImageFrame
                src={collection.image}
                alt={`Figure defining the ${collection.name} collection in sculptural dark clothing`}
                className="absolute inset-0"
                imageClassName={`group-hover:scale-[1.03] ${index % 2 ? "object-[35%_center]" : "object-[65%_center]"}`}
              />
              <div className={`page-gutter relative z-10 mx-auto flex min-h-[88svh] max-w-content items-end pb-[12vh] ${index % 2 ? "justify-end text-right" : "justify-start"}`}>
                <Reveal className="max-w-3xl">
                  <SectionLabel className="mb-5">Room {collection.index} / 03</SectionLabel>
                  <h3 className="text-statement">{collection.name}</h3>
                  <p className="text-body mt-5 max-w-lg text-bone-dim">{collection.ethos}</p>
                  <span className="editorial-link mt-8 inline-flex text-[13px] uppercase tracking-[0.22em]">Enter the Collection</span>
                </Reveal>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="craft-title" className="section-breath page-gutter mx-auto max-w-content">
        <div className="grid items-center gap-16 md:grid-cols-12 md:gap-6">
          <Reveal className="md:col-span-7">
            <ImageFrame
              src={worldImages.craft}
              alt="Extreme close-up of dense cotton folds under raking side light"
              className="aspect-[4/5] md:aspect-[6/7]"
              imageClassName="group-hover:scale-105"
              sizes="(min-width: 768px) 58vw, 100vw"
            />
          </Reveal>
          <div className="md:col-span-4 md:col-start-9">
            <SectionLabel>06 — The Making</SectionLabel>
            <Reveal delay={0.1} className="mt-8">
              <h2 id="craft-title" className="text-statement">Heavy is honest.</h2>
              <p className="text-body mt-8 max-w-prose text-bone-dim">480 grams of long-staple cotton. Compact-spun for density. Cut slowly, so the silhouette keeps its word.</p>
              <p className="mt-5 max-w-prose text-base leading-relaxed text-bone-dim/70">We make against the disposable. Weight you can feel before you see it.</p>
              <EditorialLink href="/world#making" className="mt-10">See the Making</EditorialLink>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="story-title" className="section-breath bg-raw text-void">
        <div className="page-gutter mx-auto max-w-content">
          <div className="grid items-center gap-16 md:grid-cols-12 md:gap-6">
            <Reveal className="md:col-span-6 md:col-start-2">
              <ImageFrame
                src={worldImages.story}
                alt="A figure turning in soft window light, adjusting the sleeve of a heavy garment"
                className="aspect-[4/5]"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </Reveal>
            <Reveal delay={0.15} className="md:col-span-4 md:col-start-9">
              <SectionLabel light>07 — The Story</SectionLabel>
              <h2 id="story-title" className="text-editorial mt-8">There is a kind of person who was never given permission to take up space.</h2>
              <p className="mt-8 max-w-md text-base leading-relaxed text-void/70">The oversized silhouette is not a trend. It is a reclamation. A quiet statement that you are allowed to be here, allowed to be large, allowed to be felt.</p>
              <Link href="/world#story" className="editorial-link mt-10 inline-flex !text-void" data-cursor="READ">Read The Story</Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="world-title" className="section-breath page-gutter mx-auto max-w-content">
        <div className="mb-24 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel>08 — In the World</SectionLabel>
            <Reveal className="mt-8"><h2 id="world-title" className="text-statement">Presence, lived.</h2></Reveal>
          </div>
          <p className="label-micro text-bone-dim">@InfiniteAura</p>
        </div>
        <div className="world-mosaic grid grid-cols-2 gap-4 md:grid-cols-12 md:gap-6">
          {worldTiles.map((piece, index) => (
            <Reveal key={`${piece.slug}-${index}`} className={`world-tile group ${["md:col-span-5", "md:col-span-3 md:col-start-8 md:mt-48", "md:col-span-4 md:col-start-2 md:mt-24", "md:col-span-5 md:col-start-7", "md:col-span-3 md:col-start-2 md:mt-40", "md:col-span-6 md:col-start-6 md:mt-16"][index]}`}>
              <Link href={`/pieces/${piece.slug}`} data-cursor="VIEW" className="block">
                <ImageFrame
                  src={piece.styled}
                  alt={`${piece.name} worn in the world`}
                  className={`${index % 3 === 1 ? "aspect-[4/3]" : "aspect-[3/4]"}`}
                  imageClassName="group-hover:scale-[1.03]"
                  sizes="(min-width: 768px) 42vw, 50vw"
                />
                <p className="label-micro mt-4 text-bone-dim opacity-0 transition-opacity duration-500 group-hover:opacity-100">@InfiniteAura — {piece.name}</p>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-24 text-right"><a href="https://instagram.com" rel="noreferrer" target="_blank" className="editorial-link label inline-flex" data-cursor="VIEW">Follow the world</a></div>
      </section>

      <section aria-labelledby="visit-title" className="relative min-h-[100svh] overflow-hidden">
        <ImageFrame src={worldImages.interior} alt="Dark concrete interior with a quiet rail of garments lit from one side" className="absolute inset-0" imageClassName="object-center" />
        <div className="page-gutter relative z-10 mx-auto flex min-h-[100svh] max-w-content items-end justify-center pb-[14vh] text-center">
          <Reveal>
            <SectionLabel>09 — London · By appointment</SectionLabel>
            <h2 id="visit-title" className="text-statement mt-7">The door is open.</h2>
            <EditorialLink href="/visit" cursor="VISIT" className="mt-9">Book a Viewing</EditorialLink>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
