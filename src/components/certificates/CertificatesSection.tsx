"use client";

import { motion } from "framer-motion";
import { certificates } from "@/data/certificates";
import { useReducedMotion } from "../providers/ReducedMotionProvider";
import { Award, Medal, BookOpen, ExternalLink } from "lucide-react";

export function CertificatesSection() {
  const reducedMotion = useReducedMotion();

  // Pick an icon based on index or title content for variety
  const getIcon = (title: string, index: number) => {
    if (title.toLowerCase().includes("hackathon") || title.toLowerCase().includes("athon")) {
      return <Medal size={24} className="text-teal" />;
    }
    if (title.toLowerCase().includes("course") || title.toLowerCase().includes("programming")) {
      return <BookOpen size={24} className="text-mark-dim" />;
    }
    return <Award size={24} className="text-mark" />;
  };

  return (
    <section className="py-24 md:py-32 relative">
      <div className="mx-auto max-w-6xl px-6 relative z-10">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-24">
          <div className="flex-1">
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-paper tracking-tight mb-2">
              Achievements
            </h2>
            <p className="font-body text-paper-dim">
              Hackathons, certifications, and continuous learning.
            </p>
          </div>
          <div className="hidden md:flex items-baseline gap-2 shrink-0">
            <span className="font-mono text-7xl md:text-8xl text-ink-3 tracking-tighter leading-none select-none">
              0{certificates.length}
            </span>
          </div>
        </div>

        {/* Tile Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {certificates.map((cert, index) => (
            <motion.a
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: reducedMotion ? 0 : 0.5,
                delay: reducedMotion ? 0 : index * 0.1,
                ease: [0.22, 1, 0.36, 1] as const,
              }}
              className="group relative bg-ink-2 border border-ink-3 rounded-2xl p-6 flex flex-col h-full overflow-hidden transition-all duration-300 hover:border-mark-dim/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-mark/5 cursor-pointer"
              data-cursor="highlight"
            >
              {/* Subtle hover background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-mark/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="flex items-start justify-between mb-8 relative z-10">
                <div className="bg-ink p-3 rounded-xl border border-ink-3 group-hover:border-mark-dim/30 transition-colors duration-300">
                  {getIcon(cert.title, index)}
                </div>
                <ExternalLink 
                  size={16} 
                  className="text-ink-3 group-hover:text-mark transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" 
                />
              </div>

              <h3 className="font-body font-medium text-base text-paper leading-snug mb-6 flex-1 relative z-10">
                {cert.title}
              </h3>

              <div className="flex items-center mt-auto relative z-10">
                <span className="font-mono text-xs text-muted bg-ink px-2.5 py-1 rounded-sm border border-ink-3">
                  {cert.date}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
