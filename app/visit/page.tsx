import type { Metadata } from "next";
import { AppointmentForm, ConciergeForm } from "@/components/visit/visit-forms";
import { Reveal, MaskedLine } from "@/components/motion/reveal";
import { ImageFrame } from "@/components/ui/image-frame";
import { SectionLabel } from "@/components/ui/section-label";
import { collections, worldImages } from "@/lib/site-data";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Visit",
  description: "Visit the world of INFINITE AURA in London, write to the concierge, or arrange a private viewing.",
};

export default function VisitPage() {
  return (
    <main id="main-content">
      <section aria-labelledby="visit-title" className="lighting-well page-gutter mx-auto flex min-h-[100svh] max-w-content items-end justify-center pb-[15vh] pt-32 text-center">
        <div>
          <SectionLabel>London · By appointment</SectionLabel>
          <h1 id="visit-title" className="text-statement mt-8"><MaskedLine>The door is open.</MaskedLine></h1>
          <p className="label-micro mt-7 text-bone-dim">Tuesday–Saturday · 11:00–19:00</p>
        </div>
      </section>

      <section aria-label="The physical space" className="space-y-[18vh] pb-[18vh]">
        <figure>
          <ImageFrame src={worldImages.interior} alt="The INFINITE AURA space: black walls, concrete, and a rail in soft ambient light" priority className="min-h-[110svh]" />
          <figcaption className="page-gutter label-micro mx-auto mt-5 max-w-content text-bone-dim">The room · London</figcaption>
        </figure>
        <figure className="page-gutter mx-auto max-w-content md:pl-[20vw]">
          <Reveal>
            <ImageFrame src={collections[2].overture} alt="A quiet rail of heavy garments half held in shadow" className="aspect-[4/5] md:aspect-[16/10]" />
            <figcaption className="label-micro mt-5 text-bone-dim">The pieces at rest</figcaption>
          </Reveal>
        </figure>
      </section>

      <section aria-labelledby="concierge-title" className="section-breath lighting-well page-gutter">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionLabel>The Concierge</SectionLabel>
          <h2 id="concierge-title" className="text-statement mt-8">A person will receive you.</h2>
          <p className="text-body mx-auto mt-7 max-w-prose text-bone-dim">For a question about a piece, a visit, or something that needs more care than a form can offer.</p>
          <div className="mt-12"><ConciergeForm /></div>
          {siteConfig.conciergeEmail ? <a href={`mailto:${siteConfig.conciergeEmail}`} className="label-micro focus-ring mt-8 inline-block text-bone-dim">{siteConfig.conciergeEmail}</a> : null}
        </Reveal>
      </section>

      <section aria-labelledby="appointments-title" className="section-breath page-gutter mx-auto max-w-content">
        <Reveal className="mx-auto max-w-4xl text-center">
          <SectionLabel>Appointments</SectionLabel>
          <h2 id="appointments-title" className="text-statement mt-8">The room can be yours for an hour.</h2>
          <p className="text-body mx-auto mt-7 max-w-prose text-bone-dim">A private viewing, held slowly. We will prepare the silhouettes and weights you would like to feel.</p>
        </Reveal>
        <AppointmentForm />
      </section>

      <section aria-labelledby="practical-title" className="border-t border-concrete-700/60 py-32">
        <div className="page-gutter mx-auto grid max-w-content gap-16 md:grid-cols-3">
          <div><h2 id="practical-title" className="label-micro text-bone-dim">The address</h2><address className="mt-6 max-w-xs not-italic leading-relaxed">{siteConfig.storeAddress ?? "London · Private address shared with confirmed appointments"}</address></div>
          <div><h3 className="label-micro text-bone-dim">Hours</h3><p className="mt-6 leading-relaxed">Tuesday–Saturday<br />11:00–19:00<br />By appointment</p></div>
          <div><h3 className="label-micro text-bone-dim">The way in</h3>{siteConfig.directionsUrl ? <a href={siteConfig.directionsUrl} target="_blank" rel="noreferrer" className="editorial-link label mt-6 inline-flex" data-cursor="DIRECTIONS">Find the Space</a> : <p className="mt-6 text-bone-dim">Directions arrive with your appointment.</p>}</div>
        </div>
      </section>
    </main>
  );
}
