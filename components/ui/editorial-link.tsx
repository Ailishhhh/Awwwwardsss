import Link, { type LinkProps } from "next/link";
import type { ReactNode } from "react";

type EditorialLinkProps = LinkProps & {
  children: ReactNode;
  className?: string;
  cursor?: string;
};

export function EditorialLink({ children, className = "", cursor = "ENTER", ...props }: EditorialLinkProps) {
  return (
    <Link
      {...props}
      data-cursor={cursor}
      className={`editorial-link inline-flex items-center text-[13px] uppercase tracking-[0.22em] ${className}`}
    >
      {children}
    </Link>
  );
}
