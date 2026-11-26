"use client";

import { useReducedMotion } from "./providers/ReducedMotionProvider";
import { motion } from "framer-motion";

interface GradientBleedProps {
  position?: "top" | "bottom" | "center";
  colorVariant?: "mark" | "teal" | "mixed";
  className?: string;
}

export function GradientBleed({
  position = "top",
  colorVariant = "mixed",
  className = "",
}: GradientBleedProps) {
  const reducedMotion = useReducedMotion();

  const getBackground = () => {
    switch (colorVariant) {
      case "mark":
        return "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(44,234,163,0.06) 0%, transparent 100%)";
      case "teal":
        return "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(124,254,240,0.05) 0%, transparent 100%)";
      case "mixed":
      default:
        return "radial-gradient(ellipse 40% 50% at 30% 50%, rgba(44,234,163,0.05) 0%, transparent 100%), radial-gradient(ellipse 40% 50% at 70% 50%, rgba(124,254,240,0.04) 0%, transparent 100%)";
    }
  };

  const positionClasses = {
    top: "top-0 -translate-y-1/2",
    bottom: "bottom-0 translate-y-1/2",
    center: "top-1/2 -translate-y-1/2",
  };

  if (reducedMotion) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "100px" }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      className={`absolute left-0 right-0 h-[600px] pointer-events-none z-0 ${positionClasses[position]} ${className}`}
      style={{
        background: getBackground(),
        filter: "blur(60px)",
      }}
      aria-hidden="true"
    />
  );
}
