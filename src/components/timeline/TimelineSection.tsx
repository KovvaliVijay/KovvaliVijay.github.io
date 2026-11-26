"use client";

import { useRef, useEffect } from "react";
import { timelineEntries } from "@/data/timeline";
import { TimelineItem } from "./TimelineItem";
import { useReducedMotion } from "../providers/ReducedMotionProvider";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export function TimelineSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !timelineRef.current) return;

    const ctx = gsap.context(() => {
      const items = timelineRef.current!.querySelectorAll(".timeline-item");
      const nodes = timelineRef.current!.querySelectorAll(".timeline-node");
      const spineLine = timelineRef.current!.querySelector(".spine-line");

      // Set initial states
      if (spineLine) {
        gsap.set(spineLine, { scaleY: 0, transformOrigin: "top center" });
      }

      // Spine line draws down as we scroll through the section
      if (spineLine) {
        ScrollTrigger.create({
          trigger: timelineRef.current,
          start: "top center",
          end: "bottom center",
          scrub: 0.5,
          onUpdate: (self) => {
            gsap.set(spineLine, { scaleY: self.progress });
          },
        });
      }

      // Animate each timeline item as scroll progresses
      items.forEach((item, i) => {
        const node = nodes[i];
        const card = item.querySelector(".timeline-card");

        // Node fill animation
        ScrollTrigger.create({
          trigger: item,
          start: "top 60%",
          end: "top 40%",
          scrub: 0.5,
          onEnter: () => {
            gsap.to(node, {
              backgroundColor: "#2CEAA3",
              borderColor: "#2CEAA3",
              color: "#0D1C15", // Icon color flips to dark
              boxShadow: "0 0 20px rgba(44, 234, 163, 0.4)",
              duration: 0.5,
              ease: "power2.out",
            });
          },
          onLeaveBack: () => {
            gsap.to(node, {
              backgroundColor: "#28965A",
              borderColor: "#0D1C15",
              color: "#0D1C15",
              boxShadow: "none",
              duration: 0.5,
              ease: "power2.out",
            });
          },
        });

        // Content card fade in & slide
        if (card) {
          const isEven = i % 2 === 0;
          gsap.set(card, { opacity: 0, x: isEven ? -40 : 40, y: 20 });
          
          ScrollTrigger.create({
            trigger: item,
            start: "top 75%",
            onEnter: () => {
              gsap.to(card, {
                opacity: 1,
                x: 0,
                y: 0,
                duration: 0.8,
                ease: "power3.out",
              });
            },
            once: true,
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="path" className="py-24 md:py-32 section-asymmetric-right relative" ref={sectionRef}>
      <div className="mx-auto max-w-6xl px-6 relative z-10">
        {/* Section header */}
        <div className="mb-20 text-center md:text-left">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-paper tracking-tight mb-4">
            Path So Far
          </h2>
          <p className="font-body text-paper-dim max-w-md mx-auto md:mx-0">
            A continuous loop of building, failing, and figuring it out.
          </p>
        </div>

        {/* Timeline Container */}
        <div ref={timelineRef} className="relative max-w-5xl mx-auto">
          
          {/* Central graphic spine (thicker than before) */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 md:w-1.5 -translate-x-1/2 bg-ink-3 rounded-full overflow-hidden z-0">
            <div className="spine-line w-full h-full bg-gradient-to-b from-mark via-teal to-mark origin-top" />
          </div>

          <div className="relative z-10 pt-8">
            {timelineEntries.map((entry, index) => (
              <TimelineItem key={entry.title} entry={entry} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
