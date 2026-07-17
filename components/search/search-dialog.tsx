"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { collections, products } from "@/lib/site-data";

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => inputRef.current?.focus(), 180);

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if ((event.key === "ArrowDown" || event.key === "ArrowUp") && dialogRef.current) {
        const results = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("[data-search-result]"));
        if (results.length) {
          const current = results.indexOf(document.activeElement as HTMLElement);
          const next = event.key === "ArrowDown"
            ? Math.min(results.length - 1, current + 1)
            : current <= 0 ? results.length - 1 : current - 1;
          event.preventDefault();
          results[next]?.focus();
        }
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>('a, button, input, [tabindex]:not([tabindex="-1"])'),
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      previous?.focus();
    };
  }, [onClose, open]);

  const normalized = query.trim().toLowerCase();
  const roomResults = useMemo(
    () => collections.filter((item) => `${item.name} ${item.ethos}`.toLowerCase().includes(normalized)),
    [normalized],
  );
  const pieceResults = useMemo(
    () =>
      products.filter((item) =>
        `${item.name} ${item.intent} ${item.material} ${item.weight} oversized heavy black`
          .toLowerCase()
          .includes(normalized),
      ),
    [normalized],
  );
  const hasResults = roomResults.length + pieceResults.length > 0;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Search the collections"
          className="fixed inset-0 z-[80] overflow-y-auto bg-void/95 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
        >
          <button
            type="button"
            onClick={onClose}
            data-cursor="CLOSE"
            className="focus-ring fixed right-5 top-6 z-10 flex size-11 items-center justify-center md:right-20 md:top-8"
            aria-label="Close search"
          >
            <X size={18} strokeWidth={1} />
          </button>
          <div className="page-gutter mx-auto min-h-screen max-w-content pb-32 pt-36 md:pt-44">
            <form role="search" onSubmit={(event) => event.preventDefault()} className="mx-auto max-w-4xl">
              <label htmlFor="site-search" className="sr-only">What are you looking for</label>
              <input
                ref={inputRef}
                id="site-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="What are you looking for"
                autoComplete="off"
                className="w-full border-b border-concrete-700 bg-transparent py-6 text-[clamp(2rem,5vw,4.5rem)] font-normal leading-none tracking-[-0.03em] text-bone outline-none placeholder:text-bone-dim/40 focus:border-bone"
              />
            </form>

            <div className="mx-auto mt-24 max-w-5xl" aria-live="polite" aria-atomic="false">
              {hasResults ? (
                <div className="space-y-24">
                  {roomResults.length ? (
                    <section aria-labelledby="search-rooms">
                      <p id="search-rooms" className="label-micro mb-8 text-bone-dim">Rooms</p>
                      <div className="grid gap-px bg-concrete-700 md:grid-cols-3">
                        {roomResults.map((room) => (
                          <Link
                            key={room.slug}
                            data-search-result
                            href={`/collections/${room.slug}`}
                            onClick={onClose}
                            data-cursor="ENTER"
                            className="group bg-void py-8 pr-8 focus:outline-none focus-visible:bg-concrete-900 md:py-12"
                          >
                            <span className="block text-2xl tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-2">{room.name}</span>
                            <span className="mt-3 block max-w-xs text-sm leading-relaxed text-bone-dim">{room.ethos}</span>
                          </Link>
                        ))}
                      </div>
                    </section>
                  ) : null}
                  {pieceResults.length ? (
                    <section aria-labelledby="search-pieces">
                      <p id="search-pieces" className="label-micro mb-8 text-bone-dim">Pieces</p>
                      <div className="grid gap-8 md:grid-cols-2">
                        {pieceResults.map((piece) => (
                          <Link
                            key={piece.slug}
                            data-search-result
                            href={`/pieces/${piece.slug}`}
                            onClick={onClose}
                            data-cursor="VIEW"
                            className="group grid grid-cols-[96px_1fr] items-center gap-6 focus:outline-none focus-visible:ring-1 focus-visible:ring-bone"
                          >
                            <div className="relative aspect-[3/4] overflow-hidden bg-concrete-900">
                              <Image src={piece.image} alt="" fill sizes="96px" className="object-cover grayscale transition-transform duration-700 group-hover:scale-105" />
                            </div>
                            <span>
                              <span className="label block text-bone">{piece.name}</span>
                              <span className="label-micro mt-3 block text-bone-dim">{piece.collection.replace("-", " ")} · {piece.priceLabel}</span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </section>
                  ) : null}
                </div>
              ) : (
                <div className="py-20 text-center">
                  <p className="text-body text-bone-dim">Let us show you the collections instead.</p>
                  <Link href="/collections" onClick={onClose} className="editorial-link mt-8 inline-flex" data-cursor="ENTER">Enter the Collections</Link>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
