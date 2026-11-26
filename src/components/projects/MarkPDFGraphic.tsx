"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "../providers/ReducedMotionProvider";

// Pre-calculate pseudo-random values to avoid SSR hydration mismatch
const deterministicLines = [
  { x1: 10, y1: 20, x2: 40, y2: 10, duration: 4.5, delay: 0.2 },
  { x1: 50, y1: 80, x2: 80, y2: 60, duration: 3.2, delay: 1.5 },
  { x1: 20, y1: 70, x2: 50, y2: 90, duration: 4.8, delay: 0.8 },
  { x1: 80, y1: 30, x2: 95, y2: 10, duration: 3.9, delay: 1.2 },
  { x1: 30, y1: 40, x2: 60, y2: 20, duration: 4.1, delay: 0.5 },
  { x1: 70, y1: 90, x2: 90, y2: 70, duration: 3.6, delay: 1.8 },
];

const deterministicDots = [
  { x: 10, y: 20, duration: 3.1, delay: 0.4 },
  { x: 40, y: 10, duration: 2.8, delay: 1.2 },
  { x: 50, y: 80, duration: 3.5, delay: 0.7 },
  { x: 80, y: 60, duration: 2.4, delay: 0.2 },
  { x: 20, y: 70, duration: 3.9, delay: 1.5 },
  { x: 50, y: 90, duration: 3.2, delay: 0.9 },
  { x: 80, y: 30, duration: 2.7, delay: 0.5 },
  { x: 95, y: 10, duration: 3.6, delay: 1.1 },
  { x: 30, y: 40, duration: 2.9, delay: 0.8 },
  { x: 60, y: 20, duration: 3.8, delay: 1.4 },
  { x: 70, y: 90, duration: 2.5, delay: 0.3 },
  { x: 90, y: 70, duration: 3.4, delay: 1.7 },
];

export function MarkPDFGraphic() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="absolute inset-0 flex items-center justify-center p-8 pointer-events-none">
      <div className="relative w-full max-w-[280px] aspect-square">
        {/* Document stack */}
        <motion.div
          className="absolute right-8 top-12 w-48 h-56 border border-ink-3/60 bg-ink rounded-sm shadow-xl"
          initial={{ rotate: 4, x: 10 }}
          animate={!reducedMotion ? { y: [-2, 2, -2] } : {}}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-12 top-8 w-48 h-56 border border-ink-3 bg-ink-2/80 backdrop-blur-sm rounded-sm shadow-2xl p-4 flex flex-col gap-3 overflow-hidden"
          initial={{ rotate: -2 }}
          animate={!reducedMotion ? { y: [2, -2, 2] } : {}}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Skeleton lines */}
          <div className="w-3/4 h-2 bg-ink-3 rounded-full" />
          <div className="w-full h-2 bg-ink-3 rounded-full" />
          <div className="w-5/6 h-2 bg-ink-3 rounded-full" />
          <div className="w-full h-2 bg-ink-3 rounded-full" />
          
          {/* Highlight sweeps */}
          <div className="relative w-full h-3 mt-2">
            <div className="absolute left-0 top-0 w-full h-full bg-ink-3 rounded-full" />
            {!reducedMotion && (
              <motion.div
                className="absolute left-0 top-0 h-full bg-mark/40 rounded-full origin-left"
                animate={{ scaleX: [0, 1, 1, 0, 0] }}
                transition={{ duration: 6, repeat: Infinity, times: [0, 0.2, 0.5, 0.6, 1], ease: "circInOut" }}
                style={{ width: "80%" }}
              />
            )}
          </div>
          
          <div className="relative w-full h-3">
            <div className="absolute left-0 top-0 w-full h-full bg-ink-3 rounded-full" />
            {!reducedMotion && (
              <motion.div
                className="absolute left-0 top-0 h-full bg-teal/30 rounded-full origin-left"
                animate={{ scaleX: [0, 0, 1, 1, 0] }}
                transition={{ duration: 6, repeat: Infinity, times: [0, 0.3, 0.5, 0.8, 1], ease: "circInOut" }}
                style={{ width: "60%" }}
              />
            )}
          </div>
        </motion.div>

        {/* Vector nodes & lines */}
        <div className="absolute left-0 bottom-4 w-32 h-32">
          <svg className="w-full h-full overflow-visible">
            {/* Connecting lines */}
            {!reducedMotion && deterministicLines.map((line, i) => (
              <motion.line
                key={`line-${i}`}
                x1={`${line.x1}%`}
                y1={`${line.y1}%`}
                x2={`${line.x2}%`}
                y2={`${line.y2}%`}
                stroke="#7CFEF0"
                strokeWidth="1"
                strokeOpacity="0.3"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ 
                  pathLength: [0, 1, 1, 0], 
                  opacity: [0, 0.6, 0.6, 0] 
                }}
                transition={{
                  duration: line.duration,
                  repeat: Infinity,
                  delay: line.delay,
                  ease: "easeInOut"
                }}
              />
            ))}
            
            {/* Dots */}
            {deterministicDots.map((dot, i) => {
              const isMark = i % 3 === 0;
              return (
                <motion.circle
                  key={`dot-${i}`}
                  cx={`${dot.x}%`}
                  cy={`${dot.y}%`}
                  r={isMark ? 2.5 : 1.5}
                  fill={isMark ? "#2CEAA3" : "#7CFEF0"}
                  initial={{ opacity: 0.3 }}
                  animate={!reducedMotion ? {
                    opacity: [0.3, 1, 0.3],
                    scale: [1, 1.5, 1],
                  } : {}}
                  transition={{
                    duration: dot.duration,
                    repeat: Infinity,
                    delay: dot.delay,
                  }}
                />
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}
