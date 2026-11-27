"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// three.js + react-three-fiber are by far the heaviest code on the site
// (several hundred KB and seconds of CPU on a phone). Load them only where the
// animation is worth it.
const HeroOrbit = dynamic(() => import("./HeroOrbit"), { ssr: false });

type Conn = { saveData?: boolean; effectiveType?: string };

function shouldLoad3D(): boolean {
  if (typeof window === "undefined") return false;
  if (!window.matchMedia("(min-width: 1024px)").matches) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const c = (navigator as Navigator & { connection?: Conn }).connection;
  if (c?.saveData) return false;
  if (c?.effectiveType && /(^|-)(2g|3g)$/.test(c.effectiveType)) return false;
  return true;
}

/**
 * Hero background. Everyone gets a light CSS backdrop straight away; large
 * screens on a fast connection then load the 3D animation once the browser
 * is idle, so it never delays the first paint or the headline.
 */
export default function HeroBackdrop() {
  const [show3D, setShow3D] = useState(false);

  useEffect(() => {
    if (!shouldLoad3D()) return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setShow3D(true), { timeout: 2500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = setTimeout(() => setShow3D(true), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0 w-full h-full">
      {/* Static backdrop: soft rings in the brand gold, pure CSS. */}
      <div
        className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[720px] h-[720px] max-w-none rounded-full opacity-70"
        style={{
          background:
            "radial-gradient(circle at center, rgba(212,168,67,0.20) 0%, rgba(212,168,67,0.08) 35%, rgba(250,248,245,0) 65%)",
        }}
      />
      <div className="absolute right-[2%] top-1/2 -translate-y-1/2 w-[460px] h-[460px] rounded-full border border-[#C4993C]/25 hidden md:block" />
      <div className="absolute right-[10%] top-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full border border-[#C4993C]/20 hidden md:block" />
      {show3D && <HeroOrbit />}
    </div>
  );
}
