"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "../providers/ReducedMotionProvider";
import { HeroContent } from "./HeroContent";
import { useEffect, useState } from "react";

// Lazy-load WebGL — never blocks first paint
const WebGLBackground = dynamic(
  () =>
    import("./WebGLBackground").then((mod) => ({
      default: mod.WebGLBackground,
    })),
  { ssr: false }
);

function StaticGradientFallback() {
  return (
    <div
      className="absolute inset-0 z-0"
      aria-hidden="true"
      style={{
        background:
          "radial-gradient(ellipse at 30% 40%, rgba(44,234,163,0.12) 0%, transparent 60%), " +
          "radial-gradient(ellipse at 70% 60%, rgba(124,254,240,0.08) 0%, transparent 50%), " +
          "radial-gradient(ellipse at 50% 80%, rgba(40,150,90,0.1) 0%, transparent 60%)",
      }}
    />
  );
}

export function Hero() {
  const reducedMotion = useReducedMotion();
  const [showWebGL, setShowWebGL] = useState(false);

  useEffect(() => {
    // Don't show WebGL on reduced motion or mobile (< 768px) or if device has
    // limited GPU (heuristic: devicePixelRatio check + mobile UA)
    const isMobile = window.innerWidth < 768;
    const isLowPower =
      navigator.hardwareConcurrency !== undefined &&
      navigator.hardwareConcurrency <= 2;

    if (!reducedMotion && !isMobile && !isLowPower) {
      setShowWebGL(true);
    }
  }, [reducedMotion]);

  return (
    <section className="relative overflow-hidden" id="hero">
      {showWebGL ? <WebGLBackground /> : <StaticGradientFallback />}
      <HeroContent />

      {/* Bottom fade into content */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-ink to-transparent z-10 pointer-events-none"
        aria-hidden="true"
      />
    </section>
  );
}
