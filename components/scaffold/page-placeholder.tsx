type PagePlaceholderProps = {
  eyebrow: string;
  title: string;
};

export function PagePlaceholder({ eyebrow, title }: PagePlaceholderProps) {
  return (
    <main className="flex min-h-screen items-end px-5 py-24 md:px-20">
      <div>
        <p className="mb-6 text-[11px] uppercase tracking-[0.3em] text-bone-dim">{eyebrow}</p>
        <h1 className="text-[clamp(3.5rem,9vw,9.5rem)] leading-[0.95] tracking-[-0.03em]">{title}</h1>
      </div>
    </main>
  );
}
