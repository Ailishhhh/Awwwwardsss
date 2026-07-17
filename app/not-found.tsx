import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 px-5 text-center">
      <p className="text-[11px] uppercase tracking-[0.3em] text-bone-dim">The room is quiet</p>
      <h1 className="text-[clamp(2.25rem,5vw,4.5rem)] tracking-[-0.02em]">Nothing rests here.</h1>
      <Link href="/collections" className="text-[13px] uppercase tracking-[0.22em] underline underline-offset-8">Enter the Collections</Link>
    </main>
  );
}
