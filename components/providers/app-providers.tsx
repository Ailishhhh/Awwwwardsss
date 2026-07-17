"use client";

import { MotionConfig } from "framer-motion";
import { CartProvider } from "./cart-provider";
import { SmoothScroll } from "./smooth-scroll";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.16, 1, 0.3, 1] }}>
      <CartProvider>
        <SmoothScroll />
        {children}
      </CartProvider>
    </MotionConfig>
  );
}
