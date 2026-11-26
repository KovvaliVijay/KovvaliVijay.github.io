"use client";

import { projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

export function ProjectsSection() {
  return (
    <section id="work" className="py-24 md:py-32 section-asymmetric-left relative">
      <div className="mx-auto max-w-6xl px-6 relative z-10">
        {/* Section header with oversized typography */}
        <div className="flex flex-col md:flex-row md:items-end gap-6 mb-16 md:mb-24">
          <div className="flex-1">
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-paper tracking-tight">
              Selected Work
            </h2>
          </div>
          <div className="hidden md:block shrink-0">
            <span className="font-mono text-7xl md:text-8xl text-ink-3 tracking-tighter leading-none select-none">
              0{projects.length}
            </span>
          </div>
        </div>

        {/* Bento/Mixed Grid for Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.docId} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
