"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const AuraField = dynamic(() => import("./aura-field"), { ssr: false });

export function AtmosphereLoader() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const requestIdle = window.requestIdleCallback ?? ((callback: IdleRequestCallback) => window.setTimeout(callback, 800));
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout;
    const id = requestIdle(() => setReady(true));
    return () => cancelIdle(id);
  }, []);
  return ready ? <AuraField /> : null;
}
