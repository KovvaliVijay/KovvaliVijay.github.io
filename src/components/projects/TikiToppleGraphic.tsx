"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "../providers/ReducedMotionProvider";

export function TikiToppleGraphic() {
  const reducedMotion = useReducedMotion();

  // Central server node
  const center = { cx: 100, cy: 100 };

  // Player nodes arranged around the center
  const players = [
    { cx: 100, cy: 30, color: "#2CEAA3", delay: 0 },
    { cx: 160, cy: 140, color: "#7CFEF0", delay: 1.2 },
    { cx: 40, cy: 140, color: "#28965A", delay: 0.6 },
  ];

  return (
    <div className="absolute inset-0 flex items-center justify-center p-8 pointer-events-none">
      <div className="relative w-full max-w-[200px] aspect-square">
        <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
          
          {/* Connection lines (Server Roundtrips) */}
          {players.map((p, i) => (
            <motion.line
              key={`line-${i}`}
              x1={center.cx}
              y1={center.cy}
              x2={p.cx}
              y2={p.cy}
              stroke={p.color}
              strokeWidth="1.5"
              initial={{ opacity: 0 }}
              animate={!reducedMotion ? {
                opacity: [0, 0.6, 0]
              } : { opacity: 0.1 }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: p.delay,
                repeatDelay: 1 + (i * 0.5), // Deterministic pseudo-random delay
                ease: "circOut"
              }}
            />
          ))}

          {/* Central Server Shape */}
          <circle cx={center.cx} cy={center.cy} r="16" fill="#132920" stroke="#1A352A" strokeWidth="2" />
          <motion.circle 
            cx={center.cx} 
            cy={center.cy} 
            r="4" 
            fill="#EAFCF4" 
            animate={!reducedMotion ? { opacity: [0.5, 1, 0.5] } : {}}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Player Nodes & Pulses */}
          {players.map((p, i) => (
            <g key={`player-${i}`}>
              {/* Pulse rings */}
              {!reducedMotion && (
                <>
                  <motion.circle
                    cx={p.cx}
                    cy={p.cy}
                    r="8"
                    fill="none"
                    stroke={p.color}
                    strokeWidth="1.5"
                    initial={{ scale: 1, opacity: 0.8 }}
                    animate={{ scale: 3, opacity: 0 }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: p.delay,
                      ease: "easeOut"
                    }}
                  />
                  <motion.circle
                    cx={p.cx}
                    cy={p.cy}
                    r="8"
                    fill="none"
                    stroke={p.color}
                    strokeWidth="1"
                    initial={{ scale: 1, opacity: 0.5 }}
                    animate={{ scale: 2.5, opacity: 0 }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: p.delay + 0.2,
                      ease: "easeOut"
                    }}
                  />
                </>
              )}
              {/* Token body */}
              <circle cx={p.cx} cy={p.cy} r="8" fill="#132920" stroke={p.color} strokeWidth="2" />
              <circle cx={p.cx} cy={p.cy} r="2" fill={p.color} />
            </g>
          ))}

        </svg>
      </div>
    </div>
  );
}
