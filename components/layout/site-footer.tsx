import Link from "next/link";

const footerGroups = [
  {
    title: "The World",
    links: [["Philosophy", "/world#philosophy"], ["The Story", "/world#story"], ["The Making", "/world#making"]],
  },
  {
    title: "The Pieces",
    links: [["Collections", "/collections"], ["The Vault", "/vault"], ["Visit", "/visit"]],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="page-gutter relative mx-auto max-w-content border-t border-concrete-700/60 pb-8 pt-24 md:pt-40">
      <div className="grid gap-16 md:grid-cols-3 md:gap-8">
        {footerGroups.map((group) => (
          <div key={group.title}>
            <p className="label-micro mb-8 text-bone-dim">{group.title}</p>
            <ul className="space-y-4">
              {group.links.map(([label, href]) => (
                <li key={href}><Link href={href} className="footer-link focus-ring">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="label-micro mb-8 text-bone-dim">Receive</p>
          <form className="max-w-sm" action="#">
            <label htmlFor="correspondence" className="text-sm text-bone-dim">Enter the correspondence</label>
            <div className="mt-5 flex border-b border-concrete-700 focus-within:border-bone">
              <input id="correspondence" name="email" type="email" autoComplete="email" required placeholder="Your email" className="min-w-0 flex-1 bg-transparent py-3 text-sm text-bone outline-none placeholder:text-concrete-300" />
              <button type="submit" className="label-micro focus-ring px-2" data-cursor="ENTER" aria-label="Join the correspondence">Enter</button>
            </div>
          </form>
        </div>
      </div>

      <div className="flex min-h-[55vh] flex-col items-center justify-center text-center">
        <p className="wordmark-gather text-[clamp(2.25rem,6vw,6rem)] leading-none tracking-[0.42em]">INFINITE AURA</p>
        <p className="mt-6 text-base text-bone-dim">Dress Different. Wear Aura.</p>
      </div>

      <div className="flex flex-col gap-4 border-t border-concrete-700/60 pt-8 text-[10px] uppercase tracking-[0.24em] text-concrete-300 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Infinite Aura</p>
        <div className="flex gap-6"><Link href="/privacy" className="focus-ring">Privacy</Link><Link href="/terms" className="focus-ring">Terms</Link></div>
      </div>
    </footer>
  );
}
