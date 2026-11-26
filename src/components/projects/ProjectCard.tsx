"use client";

import { useRef, useEffect } from "react";
import { ExternalLink } from "lucide-react";
import { HighlighterSweep } from "../HighlighterSweep";
import { useReducedMotion } from "../providers/ReducedMotionProvider";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { MarkPDFGraphic } from "./MarkPDFGraphic";
import { OneGoGraphic } from "./OneGoGraphic";
import { TikiToppleGraphic } from "./TikiToppleGraphic";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const isFeatured = index === 0;

  useEffect(() => {
    if (reducedMotion || !cardRef.current || !contentRef.current) return;

    // Add pre-reveal class (progressive enhancement)
    const elements = contentRef.current.querySelectorAll(".pre-reveal-target");
    elements.forEach((el) => el.classList.add("pre-reveal"));

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: cardRef.current,
        start: "top 85%",
        end: "top 40%",
        onEnter: () => {
          gsap.to(elements, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform",
          });
        },
        once: true,
      });
    }, cardRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Select graphic based on project title
  const getGraphic = (title: string) => {
    if (title.includes("MarkPDF")) return <MarkPDFGraphic />;
    if (title.includes("OneGo")) return <OneGoGraphic />;
    if (title.includes("Tiki Topple")) return <TikiToppleGraphic />;
    return null;
  };

  return (
    <div
      ref={cardRef}
      data-cursor="highlight"
      className={`group relative flex flex-col bg-ink-2 rounded-xl border border-ink-3 overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-mark/5 hover:border-mark/40 ${
        isFeatured ? "md:flex-row md:col-span-2 md:h-[480px]" : "h-full"
      }`}
    >
      {/* Corner badge */}
      <div className="absolute top-4 right-4 z-20 bg-ink/80 backdrop-blur-md px-2.5 py-1 rounded-sm border border-ink-3">
        <span className="font-mono text-[10px] text-mark-dim tracking-widest">
          {project.docId}
        </span>
      </div>

      {/* Visual Frame */}
      <div
        className={`relative bg-ink overflow-hidden border-b border-ink-3 md:border-b-0 ${
          isFeatured ? "md:w-1/2 md:border-r border-ink-3" : "h-64 shrink-0"
        }`}
      >
        {/* Render specific animated graphic */}
        <div className="absolute inset-0 opacity-80 group-hover:opacity-100 transition-opacity duration-700">
          {getGraphic(project.title)}
        </div>
        
        {/* Subtle geometric overlay for extra texture */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjAzKSIvPjwvc3ZnPg==')] opacity-30 mix-blend-screen pointer-events-none" />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className={`flex flex-col flex-1 p-6 md:p-8 lg:p-10 ${
          isFeatured ? "md:w-1/2 justify-center" : ""
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-4 pre-reveal-target">
          <h3 className="font-display text-2xl md:text-3xl text-paper leading-tight">
            <HighlighterSweep trigger="onHover">
              {project.title}
            </HighlighterSweep>
          </h3>
          <span className="font-mono text-xs text-muted whitespace-nowrap">
            {project.date}
          </span>
        </div>

        <p className="text-paper-dim text-sm md:text-base leading-relaxed mb-8 flex-1 pre-reveal-target">
          {project.description}
        </p>

        <div className="flex flex-wrap items-center gap-2 pre-reveal-target mt-auto">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[11px] text-teal border border-teal/20 bg-teal/5 px-2 py-1 rounded-sm"
            >
              {tech}
            </span>
          ))}
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-body text-xs text-mark hover:text-mark-hover transition-colors duration-300 ml-auto"
            aria-label={`${project.linkLabel} for ${project.title}`}
          >
            <ExternalLink size={14} />
            <span className="hidden sm:inline">{project.linkLabel}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
