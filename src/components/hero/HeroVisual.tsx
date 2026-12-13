"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";

// three.js + react-three-fiber live in their own chunk and are only fetched when the scene is allowed to run.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

function canRun3D() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (!window.matchMedia("(min-width: 768px)").matches) return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Shows the static poster first, then cross-fades to the WebGL scene once the browser is idle. */
export default function HeroVisual({ poster }: { poster: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);

  // The WebGL chunk (~230 KB gzipped) is fetched on the visitor's first interaction, not during page load,
  // so it never competes with hydration. Until then the animated SVG poster is shown.
  useEffect(() => {
    if (!canRun3D()) return;
    const events = ["pointermove", "pointerdown", "wheel", "scroll", "keydown", "touchstart"] as const;
    let idle: number | ReturnType<typeof setTimeout> = 0;
    const start = () => {
      events.forEach((e) => window.removeEventListener(e, start));
      const go = () => setEnabled(true);
      idle = "requestIdleCallback" in window ? window.requestIdleCallback(go, { timeout: 500 }) : setTimeout(go, 50);
    };
    events.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }));
    return () => {
      events.forEach((e) => window.removeEventListener(e, start));
      if ("cancelIdleCallback" in window && typeof idle === "number") window.cancelIdleCallback(idle);
      else clearTimeout(idle);
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative h-full w-full">
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-1000 ${ready ? "opacity-0" : "opacity-100"}`}
      >
        {poster}
      </div>
      {enabled && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <HeroScene active={inView} onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  );
}
