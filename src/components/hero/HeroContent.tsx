"use client";

import { motion } from "framer-motion";
import { HighlighterSweep } from "../HighlighterSweep";
import { useReducedMotion } from "../providers/ReducedMotionProvider";
import { Mail, Download } from "lucide-react";
const headlineWords = ["Vijay", "builds", "systems", "that"];
const highlightWord = "read,";
const trailingWords = ["retrieve,", "and", "respond."];

export function HeroContent() {
  const reducedMotion = useReducedMotion();

  const wordVariants = {
    hidden: {
      y: 40,
      opacity: 0,
      filter: "blur(8px)",
    },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        duration: reducedMotion ? 0 : 0.7,
        delay: reducedMotion ? 0 : 0.3 + i * 0.1,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  };

  const fadeUp = {
    hidden: { y: 20, opacity: 0 },
    visible: (delay: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        duration: reducedMotion ? 0 : 0.6,
        delay: reducedMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  };

  return (
    <div className="relative z-10 mx-auto max-w-6xl px-6 pt-36 pb-24 md:pt-48 md:pb-36 min-h-screen flex flex-col justify-center">
      <div className="grid grid-cols-1 gap-12 items-center">
        {/* Text Column */}
        <div className="flex flex-col justify-center">
          {/* Kicker */}
          <motion.p
            className="font-mono text-xs tracking-widest uppercase text-muted mb-6"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
          >
            B.Tech Computer Science & Engineering — LPU
          </motion.p>

      {/* Headline */}
      <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight mb-8">
        {headlineWords.map((word, i) => (
          <motion.span
            key={word}
            className="inline-block mr-[0.28em]"
            variants={wordVariants}
            initial="hidden"
            animate="visible"
            custom={i}
          >
            {word}
          </motion.span>
        ))}

        {/* "read," with highlighter sweep */}
        <motion.span
          className="inline-block mr-[0.28em]"
          variants={wordVariants}
          initial="hidden"
          animate="visible"
          custom={headlineWords.length}
        >
          <HighlighterSweep
            trigger="onMount"
            delay={reducedMotion ? 0 : 1400}
          >
            {highlightWord}
          </HighlighterSweep>
        </motion.span>

        {/* Trailing words */}
        {trailingWords.map((word, i) => (
          <motion.span
            key={word}
            className="inline-block mr-[0.28em]"
            variants={wordVariants}
            initial="hidden"
            animate="visible"
            custom={headlineWords.length + 1 + i}
          >
            {word}
          </motion.span>
        ))}
      </h1>

      {/* Subhead */}
      <motion.p
        className="text-paper-dim text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed mb-10"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={1.6}
      >
        Moving between document-intelligence backends, interface design, and
        real-time multiplayer work. Currently building{" "}
        <span className="text-mark font-medium">MarkPDF</span> — a RAG-powered
        platform for reading, marking up, and retrieving knowledge from PDFs.
      </motion.p>

      {/* CTA Row */}
      <motion.div
        className="flex flex-wrap items-center gap-4"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={1.9}
      >
        <a
          href="#work"
          onClick={(e) => {
            e.preventDefault();
            document
              .querySelector("#work")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          data-magnetic
          data-cursor="highlight"
          className="inline-flex items-center gap-2 bg-mark text-ink font-body font-semibold text-sm px-7 py-3.5 rounded-sm hover:bg-mark-hover transition-colors duration-300"
        >
          View my work
        </a>
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=vijaykovvali3@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="highlight"
          className="inline-flex items-center gap-2 border border-ink-3 text-paper-dim font-body text-sm px-7 py-3.5 rounded-sm hover:border-mark hover:text-mark transition-colors duration-300"
          aria-label="Send email to Vijay"
        >
          <Mail size={16} />
          Email me
        </a>
        <a
          href="https://drive.google.com/uc?export=download&id=17_Aia13FsSe95_hYb2dHG8tgG2fUWp-L"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="highlight"
          className="inline-flex items-center gap-2 border border-ink-3 text-paper-dim font-body text-sm px-7 py-3.5 rounded-sm hover:border-mark hover:text-mark transition-colors duration-300 group"
          aria-label="Download Vijay Kovvali CV"
        >
          <Download size={16} className="group-hover:translate-y-0.5 transition-transform duration-300" />
          Download CV
        </a>
      </motion.div>
        </div>
      </div>
    </div>
  );
}
