"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "../providers/ReducedMotionProvider";

export function OneGoGraphic() {
  const reducedMotion = useReducedMotion();

  // A smooth curved path simulating a route
  const pathD = "M 20 80 Q 50 10 100 50 T 180 30";
  
  // Abstract category nodes placed near the path
  const nodes = [
    { cx: 20, cy: 80, r: 3, color: "#7CFEF0" }, // Start
    { cx: 65, cy: 30, r: 2.5, color: "#2CEAA3" }, // Node 1
    { cx: 100, cy: 50, r: 4, color: "#28965A" }, // Node 2
    { cx: 140, cy: 45, r: 2, color: "#7CFEF0" }, // Node 3
    { cx: 180, cy: 30, r: 4, color: "#2CEAA3" }, // End
  ];

  // Orbital floating dots around nodes
  const orbits = [
    { cx: 60, cy: 20, delay: 0 },
    { cx: 105, cy: 65, delay: 1.5 },
    { cx: 175, cy: 15, delay: 0.5 },
  ];

  return (
    <div className="absolute inset-0 flex items-center justify-center p-8 pointer-events-none">
      <div className="relative w-full max-w-[240px] aspect-[4/3]">
        <svg viewBox="0 0 200 120" className="w-full h-full overflow-visible">
          
          {/* Base Path */}
          <path
            d={pathD}
            fill="none"
            stroke="#1A352A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Animated dashed overlay representing progress */}
          {!reducedMotion && (
            <motion.path
              d={pathD}
              fill="none"
              stroke="#2CEAA3"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="4 8"
              initial={{ strokeDashoffset: 120 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="opacity-40"
            />
          )}

          {/* Traveling dot along the path */}
          {!reducedMotion && (
            <motion.circle
              r="3"
              fill="#EAFCF4"
              className="filter drop-shadow-[0_0_4px_rgba(234,252,244,0.8)]"
            >
              <animateMotion
                dur="6s"
                repeatCount="indefinite"
                path={pathD}
                keyPoints="0;1;1;0"
                keyTimes="0;0.4;0.5;0.9"
                calcMode="linear"
              />
            </motion.circle>
          )}

          {/* Static Route Nodes */}
          {nodes.map((n, i) => (
            <circle
              key={`node-${i}`}
              cx={n.cx}
              cy={n.cy}
              r={n.r}
              fill={n.color}
              className="opacity-80"
            />
          ))}

          {/* Orbiting abstract dots (categories) */}
          {!reducedMotion && orbits.map((o, i) => (
            <motion.circle
              key={`orbit-${i}`}
              cx={o.cx}
              cy={o.cy}
              r="1.5"
              fill="#A9C9BA"
              initial={{ rotate: 0, opacity: 0.3 }}
              animate={{ 
                rotate: 360,
                opacity: [0.3, 0.8, 0.3]
              }}
              transition={{
                rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                opacity: { duration: 3, repeat: Infinity, delay: o.delay, ease: "easeInOut" }
              }}
              style={{ transformOrigin: `${o.cx + 5}px ${o.cy + 5}px` }}
            />
          ))}
          
        </svg>
      </div>
    </div>
  );
}
