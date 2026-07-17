"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function Threshold() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const glowX = useSpring(x, { stiffness: 24, damping: 28 });
  const glowY = useSpring(y, { stiffness: 24, damping: 28 });

  useEffect(() => {
    function move(event: PointerEvent) {
      x.set((event.clientX / window.innerWidth - 0.5) * 20);
      y.set((event.clientY / window.innerHeight - 0.5) * 20);
    }
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <section aria-labelledby="threshold-wordmark" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-void-deep text-center">
      <motion.div
        aria-hidden="true"
        className="absolute inset-[-10%] bg-[radial-gradient(120%_90%_at_50%_38%,rgba(255,255,255,0.065),transparent_60%)]"
        style={{ x: glowX, y: glowY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
      />
      <div className="relative z-10">
        <motion.h1
          id="threshold-wordmark"
          className="pl-[0.42em] text-[clamp(1rem,2.2vw,2rem)] tracking-[0.42em]"
          initial={{ opacity: 0, letterSpacing: "0.62em" }}
          animate={{ opacity: 0.92, letterSpacing: "0.42em" }}
          transition={{ duration: 1.6, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          INFINITE AURA
        </motion.h1>
        <motion.p
          className="label-micro mt-7 text-bone-dim"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.5, y: 0 }}
          transition={{ duration: 1.1, delay: 2.1 }}
          aria-live="polite"
        >
          Dress Different. Wear Aura.
        </motion.p>
      </div>
      <motion.div
        aria-hidden="true"
        className="absolute bottom-10 left-1/2 h-16 w-px -translate-x-1/2 overflow-hidden bg-concrete-700"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6, duration: 0.8 }}
      >
        <motion.span className="block h-5 w-px bg-bone" animate={{ y: [-20, 64] }} transition={{ duration: 2.4, repeat: Infinity, ease: [0.65, 0, 0.35, 1] }} />
      </motion.div>
    </section>
  );
}
