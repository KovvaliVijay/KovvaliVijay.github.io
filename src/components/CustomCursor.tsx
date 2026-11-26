"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./providers/ReducedMotionProvider";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    // Detect touch device
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const handleMouseMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);

      // Magnetic pull on CTA buttons
      const target = e.target as HTMLElement;
      const magneticEl = target.closest("[data-magnetic]") as HTMLElement;
      if (magneticEl) {
        const rect = magneticEl.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 80) {
          const pull = 0.3;
          magneticEl.style.transform = `translate(${dx * pull}px, ${dy * pull}px)`;
        } else {
          magneticEl.style.transform = "";
        }
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest(
          "a, button, [data-cursor='highlight'], [role='button']"
        )
      ) {
        setIsHovering(true);
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest(
          "a, button, [data-cursor='highlight'], [role='button']"
        )
      ) {
        setIsHovering(false);
        // Reset magnetic transforms
        const magneticEl = target.closest("[data-magnetic]") as HTMLElement;
        if (magneticEl) magneticEl.style.transform = "";
      }
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    document.documentElement.addEventListener("mouseenter", handleMouseEnter);

    let raf: number;
    const animate = () => {
      // Smooth follow
      dotPos.current.x += (pos.current.x - dotPos.current.x) * 0.2;
      dotPos.current.y += (pos.current.y - dotPos.current.y) * 0.2;
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.1;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.1;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dotPos.current.x}px, ${dotPos.current.y}px) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px) translate(-50%, -50%) scale(${isHovering ? 1 : 0})`;
      }

      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      document.documentElement.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [reducedMotion, visible, isHovering]);

  if (reducedMotion) return null;

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className="custom-cursor fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          backgroundColor: "#2CEAA3",
          mixBlendMode: "difference",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.3s",
        }}
        aria-hidden="true"
      />
      {/* Ring */}
      <div
        ref={ringRef}
        className="custom-cursor fixed top-0 left-0 z-[9998] pointer-events-none"
        style={{
          width: 48,
          height: 48,
          borderRadius: "50%",
          border: "1.5px solid #2CEAA3",
          backgroundColor: "rgba(44, 234, 163, 0.08)",
          mixBlendMode: "difference",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.3s, transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        aria-hidden="true"
      />
    </>
  );
}
