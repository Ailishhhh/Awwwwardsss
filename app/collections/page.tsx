import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { ImageFrame } from "@/components/ui/image-frame";
import { SectionLabel } from "@/components/ui/section-label";
import { collections } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "The Collections",
  description: "Enter the three rooms of INFINITE AURA: Presence, Gravity, and After Dark.",
};

export default function CollectionsPage() {
  return (
    <main id="main-content">
      <section className="lighting-well page-gutter mx-auto flex min-h-[100svh] max-w-content items-end pb-[16vh] pt-32">
        <div>
          <SectionLabel>The Gallery Floor</SectionLabel>
          <h1 className="text-monument mt-8">The Collections</h1>
          <p className="text-body mt-8 max-w-prose text-bone-dim">Three rooms. Each with its own gravity. Nothing here was made to be scanned.</p>
        </div>
      </section>

      <section aria-label="Collection rooms" className="pb-[18vh]">
        {collections.map((room, index) => (
          <Link key={room.slug} href={`/collections/${room.slug}`} className="group relative block min-h-[100svh] overflow-hidden border-t border-concrete-700/50" data-cursor="ENTER">
            <ImageFrame src={room.image} alt={`The atmosphere of ${room.name}`} className="absolute inset-0" imageClassName={`group-hover:scale-[1.03] ${index % 2 ? "object-left" : "object-right"}`} priority={index === 0} />
            <div className={`page-gutter relative z-10 mx-auto flex min-h-[100svh] max-w-content items-end pb-[13vh] ${index % 2 ? "justify-end text-right" : "justify-start"}`}>
              <Reveal>
                <SectionLabel>Room {room.index} / 03</SectionLabel>
                <h2 className="text-statement mt-6">{room.name}</h2>
                <p className="text-body mt-5 max-w-md text-bone-dim">{room.ethos}</p>
                <span className="editorial-link label mt-9 inline-flex">Step Inside</span>
              </Reveal>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
