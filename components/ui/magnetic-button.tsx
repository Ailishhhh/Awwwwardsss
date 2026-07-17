"use client";

import { useRef } from "react";
import gsap from "gsap";

type MagneticButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export function MagneticButton({ children, className = "", ...props }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);

  function move(event: React.PointerEvent<HTMLButtonElement>) {
    if (!ref.current || event.pointerType !== "mouse") return;
    const rect = ref.current.getBoundingClientRect();
    gsap.to(ref.current, {
      x: (event.clientX - rect.left - rect.width / 2) * 0.12,
      y: (event.clientY - rect.top - rect.height / 2) * 0.16,
      duration: 0.5,
      ease: "power3.out",
    });
  }

  function reset() {
    if (ref.current) gsap.to(ref.current, { x: 0, y: 0, duration: 0.8, ease: "power3.out" });
  }

  return (
    <button ref={ref} onPointerMove={move} onPointerLeave={reset} className={`invitation-button ${className}`} {...props}>
      {children}
    </button>
  );
}
