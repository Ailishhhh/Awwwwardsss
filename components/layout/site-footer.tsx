import Link from "next/link";
import { CorrespondenceForm } from "./correspondence-form";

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
          <CorrespondenceForm />
        </div>
      </div>

      <div className="flex min-h-[55vh] flex-col items-center justify-center text-center">
        <p className="wordmark-gather whitespace-nowrap text-[clamp(1.1rem,5.8vw,6rem)] leading-none tracking-[0.2em] md:tracking-[0.42em]">INFINITE AURA</p>
        <p className="mt-6 text-base text-bone-dim">Dress Different. Wear Aura.</p>
      </div>

      <div className="flex flex-col gap-4 border-t border-concrete-700/60 pt-8 text-[11px] uppercase tracking-[0.24em] text-bone-dim/80 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Infinite Aura</p>
        <div className="flex gap-6"><Link href="/privacy" className="focus-ring">Privacy</Link><Link href="/terms" className="focus-ring">Terms</Link></div>
      </div>
    </footer>
  );
}
