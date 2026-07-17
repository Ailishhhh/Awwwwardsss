"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { damping: 30, stiffness: 240, mass: 0.7 });
  const springY = useSpring(y, { damping: 30, stiffness: 240, mass: 0.7 });
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    document.documentElement.classList.add("cursor-enhanced");
    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      const target = (event.target as HTMLElement).closest<HTMLElement>("[data-cursor], a, button");
      setActive(Boolean(target));
      setLabel(target?.dataset.cursor ?? "");
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      document.documentElement.classList.remove("cursor-enhanced");
      window.removeEventListener("pointermove", move);
    };
  }, [x, y]);

  return (
    <motion.div
      aria-hidden="true"
      className="custom-cursor"
      style={{ x: springX, y: springY }}
      animate={{ width: active ? 44 : 8, height: active ? 44 : 8, opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      {label && active ? <span>{label}</span> : null}
    </motion.div>
  );
}
