export function SectionLabel({ children, light = false, className = "" }: { children: React.ReactNode; light?: boolean; className?: string }) {
  return (
    <p className={`label-micro ${light ? "text-void/70" : "text-bone-dim/70"} ${className}`}>
      {children}
    </p>
  );
}
