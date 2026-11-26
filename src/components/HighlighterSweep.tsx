"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "./providers/ReducedMotionProvider";

interface HighlighterSweepProps {
  children: ReactNode;
  trigger: "onMount" | "onHover";
  delay?: number;
  className?: string;
}

export function HighlighterSweep({
  children,
  trigger,
  delay = 0,
  className = "",
}: HighlighterSweepProps) {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (trigger === "onMount") {
      const timer = setTimeout(() => setActive(true), delay);
      return () => clearTimeout(timer);
    }
  }, [trigger, delay]);

  const handleMouseEnter = () => {
    if (trigger === "onHover") setActive(true);
  };

  const handleMouseLeave = () => {
    if (trigger === "onHover") setActive(false);
  };

  return (
    <span
      ref={ref}
      className={`relative inline-block ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* The highlight bar behind the text */}
      <span
        className="absolute inset-0 bg-mark origin-left z-0 pointer-events-none"
        style={{
          transform: active ? "scaleX(1)" : "scaleX(0)",
          transition: reducedMotion
            ? "none"
            : "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        aria-hidden="true"
      />
      {/* The text on top — flips to ink color when sweep is active */}
      <span
        className={`relative z-10 transition-colors duration-300 ${
          active ? "text-ink" : ""
        }`}
        style={reducedMotion ? { transition: "none" } : undefined}
      >
        {children}
      </span>
    </span>
  );
}
