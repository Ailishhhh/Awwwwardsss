import type { Metadata } from "next";
import { Reveal, MaskedLine } from "@/components/motion/reveal";
import { EditorialLink } from "@/components/ui/editorial-link";
import { ImageFrame } from "@/components/ui/image-frame";
import { SectionLabel } from "@/components/ui/section-label";
import { worldImages } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "The World",
  description: "The philosophy, story, and making of INFINITE AURA. A mirror, not a catalog.",
};

const beliefs = [
  <>Restraint is the <span className="text-bone-dim/60">loudest thing</span> in the room.</>,
  <><span className="text-bone-dim/60">Weight</span> equals worth.</>,
  <>We are a mirror, <span className="text-bone-dim/60">not a catalog.</span></>,
];

export default function WorldPage() {
  return (
    <main id="main-content">
      <section id="philosophy" aria-labelledby="world-title" className="lighting-well page-gutter mx-auto flex min-h-[100svh] max-w-content items-end pb-[15vh] pt-32">
        <div>
          <SectionLabel>The World · Chamber 01</SectionLabel>
          <h1 id="world-title" className="text-monument mt-8"><MaskedLine>The Philosophy</MaskedLine></h1>
        </div>
      </section>

      <section aria-label="Our beliefs" className="pb-[18vh]">
        {beliefs.map((belief, index) => (
          <div key={index} className={`lighting-well page-gutter mx-auto flex min-h-[100svh] max-w-content items-center ${index === 1 ? "justify-end text-right" : index === 2 ? "justify-center text-center" : "justify-start"}`}>
            <Reveal className="max-w-6xl">
              <p className="label-micro mb-8 text-bone-dim">00{index + 1}</p>
              <h2 className="text-statement">{belief}</h2>
            </Reveal>
          </div>
        ))}
      </section>

      <section id="story" aria-labelledby="story-title" className="section-breath bg-raw text-void">
        <div className="page-gutter mx-auto max-w-content">
          <SectionLabel light>The World · Chamber 02</SectionLabel>
          <h2 id="story-title" className="text-statement mt-8">The Story</h2>

          <div className="mt-32 grid items-center gap-16 md:grid-cols-12 md:gap-6">
            <Reveal className="md:col-span-6 md:col-start-1">
              <ImageFrame src={worldImages.story} alt="A figure turning in natural window light, held between softness and scale" className="aspect-[4/5]" sizes="(min-width: 768px) 50vw, 100vw" />
            </Reveal>
            <Reveal delay={0.12} className="md:col-span-4 md:col-start-9">
              <p className="text-editorial">There is a kind of person who was never given permission.</p>
              <p className="mt-8 text-base leading-relaxed text-void/70">Permission to take up space. To be soft and imposing at once. To be seen without performing.</p>
            </Reveal>
          </div>

          <div className="mt-[18vh] grid items-center gap-16 md:grid-cols-12 md:gap-6">
            <Reveal className="md:col-span-4 md:col-start-2">
              <p className="text-editorial">The oversized silhouette is a reclamation of space.</p>
              <p className="mt-8 text-base leading-relaxed text-void/70">When you occupy more room than your body strictly needs, you say it first to yourself: I am allowed to be here. I am allowed to be felt.</p>
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-6 md:col-start-7">
              <ImageFrame src={worldImages.hero} alt="A monumental silhouette standing still against concrete" className="aspect-[4/5]" sizes="(min-width: 768px) 50vw, 100vw" />
            </Reveal>
          </div>

          <Reveal className="mx-auto mt-[18vh] max-w-4xl py-24 text-center">
            <blockquote className="text-editorial">“We are not the brand you wear to be noticed. We are the brand you wear to stop needing to be noticed.”</blockquote>
          </Reveal>
        </div>
      </section>

      <section id="making" aria-labelledby="making-title" className="section-breath">
        <div className="page-gutter mx-auto max-w-content">
          <div className="grid items-center gap-16 md:grid-cols-12 md:gap-6">
            <Reveal className="md:col-span-7">
              <ImageFrame src={worldImages.craft} alt="Dense cotton and a raw seam revealed by hard raking light" className="aspect-square md:aspect-[6/7]" sizes="(min-width: 768px) 58vw, 100vw" />
            </Reveal>
            <Reveal delay={0.12} className="md:col-span-4 md:col-start-9">
              <SectionLabel>The World · Chamber 03</SectionLabel>
              <h2 id="making-title" className="text-statement mt-8">The Making</h2>
              <p className="text-body mt-8 text-bone-dim">The philosophy is built into the cloth. Dense cotton. Long fibres. Seams given room to hold. Nothing weightless. Nothing disposable.</p>
              <dl className="mt-12 space-y-7 border-t border-concrete-700 pt-8">
                <div className="flex justify-between gap-6"><dt className="label-micro text-bone-dim">Weight</dt><dd className="label">480–600 GSM</dd></div>
                <div className="flex justify-between gap-6"><dt className="label-micro text-bone-dim">Fibre</dt><dd className="label">Long-staple cotton</dd></div>
                <div className="flex justify-between gap-6"><dt className="label-micro text-bone-dim">Pace</dt><dd className="label">Deliberate</dd></div>
              </dl>
              <EditorialLink href="/collections" className="mt-12">Enter the Collections</EditorialLink>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
