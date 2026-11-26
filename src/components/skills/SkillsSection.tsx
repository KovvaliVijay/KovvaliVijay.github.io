"use client";

import { skillGroups } from "@/data/skills";
import { SkillGroup } from "./SkillGroup";
import { Cpu } from "lucide-react";

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 md:py-32 relative">
      <div className="mx-auto max-w-6xl px-6 relative z-10">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-24">
          <div className="flex items-center gap-4">
            <Cpu className="text-mark hidden sm:block" size={40} strokeWidth={1.5} />
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-paper tracking-tight">
              Capabilities
            </h2>
          </div>
          <div className="text-left md:text-right">
            <span className="font-mono text-xs text-mark uppercase tracking-widest block mb-2">
              Toolkit
            </span>
            <p className="font-body text-paper-dim max-w-xs">
              04 core domains spanning low-level logic to high-fidelity interface design.
            </p>
          </div>
        </div>

        {/* Bento grid container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-start">
          {skillGroups.map((group, index) => (
            <SkillGroup key={group.title} group={group} groupIndex={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
