"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const statements = [
  <><span className="text-bone-dim/60">Clothing is a broadcast.</span><br />Most people broadcast noise.</>,
  <>We make <span className="text-bone">silence</span> that carries.</>,
  <><span className="text-bone-dim/60">You do not wear the garment.</span><br />You wear the space around you.</>,
];

function Statement({ index, progress }: { index: number; progress: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const centers = [0.17, 0.5, 0.83];
  const center = centers[index];
  const opacity = useTransform(progress, [center - 0.16, center - 0.08, center + 0.08, center + 0.16], [0, 1, 1, 0]);
  const y = useTransform(progress, [center - 0.16, center, center + 0.16], [48, 0, -48]);
  const positions = ["items-end justify-start pb-[16vh]", "items-start justify-end pt-[18vh] text-right", "items-end justify-center pb-[20vh] text-center"];

  return (
    <motion.div style={{ opacity, y }} className={`absolute inset-0 flex px-5 md:px-20 ${positions[index]}`}>
      <div className="max-w-[70rem]">
        <p className="label-micro mb-8 text-bone-dim/50">00{index + 1}</p>
        <h2 className="text-statement">{statements[index]}</h2>
      </div>
    </motion.div>
  );
}

export function PhilosophySequence() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section ref={ref} id="philosophy" aria-label="The philosophy" className="relative h-[330svh] bg-void">
      <div className="sticky top-0 h-[100svh] overflow-hidden lighting-well">
        {statements.map((_, index) => <Statement key={index} index={index} progress={scrollYProgress} />)}
      </div>
    </section>
  );
}
