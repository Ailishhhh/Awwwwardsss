"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useCart } from "@/components/providers/cart-provider";
import { SearchDialog } from "@/components/search/search-dialog";

const nav = [
  ["Collections", "/collections"],
  ["The World", "/world"],
  ["Visit", "/visit"],
  ["The Vault", "/vault"],
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const { count, openBag } = useCart();
  const [visible, setVisible] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const closeSearch = useCallback(() => setSearchOpen(false), []);

  useEffect(() => {
    let previous = window.scrollY;
    let pauseTimer = 0;
    function onScroll() {
      const current = window.scrollY;
      setVisible(current < 80 || current < previous);
      previous = current;
      window.clearTimeout(pauseTimer);
      pauseTimer = window.setTimeout(() => setVisible(true), 900);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(pauseTimer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => menuRef.current?.querySelector<HTMLElement>("button")?.focus(), 100);
    function keydown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
      if (event.key !== "Tab" || !menuRef.current) return;
      const items = Array.from(menuRef.current.querySelectorAll<HTMLElement>("a, button"));
      if (!items.length) return;
      if (event.shiftKey && document.activeElement === items[0]) {
        event.preventDefault();
        items.at(-1)?.focus();
      } else if (!event.shiftKey && document.activeElement === items.at(-1)) {
        event.preventDefault();
        items[0].focus();
      }
    }
    document.addEventListener("keydown", keydown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
      document.removeEventListener("keydown", keydown);
      previous?.focus();
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-24"
        initial={false}
        animate={{ y: visible ? 0 : "-100%", opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <nav aria-label="Primary" className="page-gutter relative mx-auto flex h-full max-w-content items-center justify-between">
          <div className="pointer-events-auto hidden items-center gap-7 xl:flex">
            {nav.map(([label, href]) => (
              <Link key={href} href={href} aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined} className={`nav-link focus-ring ${pathname.startsWith(href) ? "text-bone" : "text-bone-dim"}`}>{label}</Link>
            ))}
          </div>
          <Link href="/" aria-label="INFINITE AURA entrance" className="pointer-events-auto whitespace-nowrap text-[11px] tracking-[0.3em] text-bone focus-ring md:absolute md:left-1/2 md:-translate-x-1/2 md:text-[13px] md:tracking-[0.38em]">INFINITE AURA</Link>
          <div className="pointer-events-auto ml-auto flex items-center gap-5 md:gap-7">
            <button type="button" onClick={() => setSearchOpen(true)} className="search-mark focus-ring hidden md:grid" aria-label="Search"><span aria-hidden="true" /></button>
            <button type="button" onClick={openBag} className="nav-link focus-ring min-w-6" aria-label={`The Bag, ${count} ${count === 1 ? "piece" : "pieces"}`} data-cursor="BAG">{count}</button>
            <button type="button" onClick={() => setMenuOpen(true)} className="nav-link focus-ring xl:hidden" aria-expanded={menuOpen} aria-controls="mobile-menu">Menu</button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div ref={menuRef} id="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation" className="fixed inset-0 z-[70] flex flex-col bg-void-deep px-5 py-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="flex items-center justify-between">
              <p className="text-[12px] tracking-[0.38em]">INFINITE AURA</p>
              <button type="button" onClick={() => setMenuOpen(false)} className="focus-ring flex size-11 items-center justify-center" aria-label="Close menu"><X size={18} strokeWidth={1} /></button>
            </div>
            <nav aria-label="Mobile" className="my-auto flex flex-col gap-8">
              {nav.map(([label, href], index) => (
                <motion.div key={href} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08, duration: 0.8 }}>
                  <Link href={href} className="focus-ring text-[clamp(2.5rem,12vw,5rem)] leading-none tracking-[-0.03em]">{label}</Link>
                </motion.div>
              ))}
            </nav>
            <div className="flex items-end justify-between gap-8">
              <p className="label-micro text-bone-dim">Dress Different. Wear Aura.</p>
              <Link href="/search" className="nav-link focus-ring">Search</Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <SearchDialog open={searchOpen} onClose={closeSearch} />
    </>
  );
}
