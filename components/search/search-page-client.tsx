"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { collections, products } from "@/lib/site-data";

export function SearchPageClient() {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();
  const rooms = useMemo(() => collections.filter((room) => `${room.name} ${room.ethos}`.toLowerCase().includes(normalized)), [normalized]);
  const pieces = useMemo(() => products.filter((piece) => `${piece.name} ${piece.intent} ${piece.material} ${piece.collection} heavy oversized black`.toLowerCase().includes(normalized)), [normalized]);
  const empty = rooms.length === 0 && pieces.length === 0;

  return (
    <>
      <div className="lighting-well flex min-h-[72svh] items-center pt-24">
        <div className="page-gutter mx-auto w-full max-w-5xl">
          <p className="label-micro text-bone-dim">The Concierge</p>
          <form role="search" onSubmit={(event) => event.preventDefault()} className="mt-10">
            <label htmlFor="search-page-field" className="sr-only">What are you looking for</label>
            <input
              id="search-page-field"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              autoComplete="off"
              autoFocus
              placeholder="What are you looking for"
              className="w-full border-b border-concrete-700 bg-transparent py-6 text-[clamp(2.25rem,6vw,5.5rem)] leading-none tracking-[-0.03em] text-bone outline-none placeholder:text-bone-dim/30 focus:border-bone"
            />
          </form>
          <p className="mt-6 max-w-prose text-sm leading-relaxed text-bone-dim">Try a feeling, a weight, or a room. Heavy. Oversized. Black. Silence.</p>
        </div>
      </div>

      <div className="section-breath page-gutter mx-auto max-w-content" aria-live="polite">
        {empty ? (
          <div className="py-32 text-center">
            <p className="text-body text-bone-dim">Let us show you the collections instead.</p>
            <Link href="/collections" className="editorial-link label mt-10 inline-flex" data-cursor="ENTER">Enter the Collections</Link>
          </div>
        ) : (
          <div className="space-y-40">
            {rooms.length ? (
              <section aria-labelledby="room-results">
                <p id="room-results" className="label-micro mb-12 text-bone-dim">Rooms</p>
                <div className="grid gap-8 md:grid-cols-3">
                  {rooms.map((room) => (
                    <Link key={room.slug} href={`/collections/${room.slug}`} className="group" data-cursor="ENTER">
                      <div className="relative aspect-[4/3] overflow-hidden bg-concrete-900">
                        <Image src={room.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover grayscale transition-transform duration-1000 ease-settle group-hover:scale-105" />
                      </div>
                      <h2 className="mt-6 text-2xl tracking-[-0.02em]">{room.name}</h2>
                      <p className="mt-3 text-sm text-bone-dim">{room.ethos}</p>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}
            {pieces.length ? (
              <section aria-labelledby="piece-results">
                <p id="piece-results" className="label-micro mb-12 text-bone-dim">Pieces</p>
                <div className="grid gap-x-6 gap-y-24 md:grid-cols-2 lg:grid-cols-3">
                  {pieces.map((piece, index) => (
                    <Link key={piece.slug} href={`/pieces/${piece.slug}`} className={`group ${index % 3 === 1 ? "md:mt-24" : ""}`} data-cursor="VIEW">
                      <div className="relative aspect-[3/4] overflow-hidden bg-concrete-900">
                        <Image src={piece.image} alt={`${piece.name} portrait`} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover grayscale-[30%] transition-transform duration-1000 ease-settle group-hover:scale-[1.03]" />
                      </div>
                      <div className="mt-5 flex justify-between gap-5">
                        <h2 className="label">{piece.name}</h2><p className="label-micro text-bone-dim">{piece.priceLabel}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        )}
      </div>
    </>
  );
}
