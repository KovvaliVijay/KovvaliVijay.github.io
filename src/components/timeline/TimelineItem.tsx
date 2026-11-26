"use client";

import type { TimelineEntry } from "@/data/timeline";
import { GraduationCap, Briefcase, Award } from "lucide-react";

interface TimelineItemProps {
  entry: TimelineEntry;
  index: number;
}

export function TimelineItem({ entry, index }: TimelineItemProps) {
  const isEven = index % 2 === 0;

  // Determine icon based on entry title/type
  const getIcon = () => {
    if (entry.title.includes("Design") || entry.title.includes("Training")) {
      return <Briefcase size={20} className="text-ink" />;
    }
    if (entry.title.includes("B.Tech") || entry.title.includes("Intermediate") || entry.title.includes("Matriculation")) {
      return <GraduationCap size={20} className="text-ink" />;
    }
    return <Award size={20} className="text-ink" />;
  };

  // Get just the year or the range for the oversized graphic
  const yearText = entry.dateRange.includes("Present")
    ? "Now"
    : entry.dateRange.match(/\d{4}$/)?.[0] || entry.dateRange.substring(0, 4);

  return (
    <div className={`timeline-item relative flex flex-col md:flex-row items-center justify-between mb-16 md:mb-32 last:mb-0 ${isEven ? "md:flex-row-reverse" : ""}`}>
      
      {/* Center Spine Node */}
      <div className="absolute left-8 md:left-1/2 top-0 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-20 flex items-center justify-center">
        <div 
          className="timeline-node w-12 h-12 rounded-full border-4 border-ink bg-mark-dim flex items-center justify-center transition-colors duration-500 shadow-[0_0_0_4px_rgba(13,28,21,1)]"
          data-index={index}
        >
          {getIcon()}
        </div>
      </div>

      {/* Spacer for alternating layout (empty side) */}
      <div className="hidden md:block md:w-5/12" />

      {/* Content Card */}
      <div className={`relative z-10 w-full pl-24 md:pl-0 md:w-5/12 ${isEven ? "md:pr-16 lg:pr-24" : "md:pl-16 lg:pl-24"}`}>
        {entry.url ? (
          <a 
            href={entry.url}
            target="_blank"
            rel="noopener noreferrer"
            className="timeline-card block bg-ink-2/80 backdrop-blur-sm border border-ink-3 rounded-2xl p-6 md:p-8 hover:border-mark-dim/50 transition-colors duration-300 relative overflow-hidden group cursor-pointer"
          >
            {/* Subtle glow effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-mark/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              {/* Large year accent */}
              <span className="absolute -top-4 -right-2 text-6xl md:text-8xl font-display font-black text-ink-3/30 select-none z-0 pointer-events-none">
                {yearText}
              </span>

              <div className="flex items-start justify-between mb-3 relative z-10">
                <span className="font-mono text-xs text-mark px-2 py-0.5 rounded-sm bg-mark/10 border border-mark/20">
                  {entry.dateRange}
                </span>
                <Award size={16} className="text-ink-3 group-hover:text-mark transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>

              <h3 className="font-display text-xl md:text-2xl text-paper leading-snug mb-2 relative z-10 group-hover:text-mark transition-colors duration-300">
                {entry.title}
              </h3>
              
              <p className="font-body text-base text-paper-dim mb-4 relative z-10">
                {entry.institution}
                {entry.location && (
                  <span className="text-muted">, {entry.location}</span>
                )}
              </p>

              {entry.detail && (
                <div className="inline-flex items-center relative z-10">
                  <span className="font-mono text-xs text-teal px-3 py-1.5 rounded-md bg-ink-3/50 border border-ink-3">
                    {entry.detail}
                  </span>
                </div>
              )}
            </div>
          </a>
        ) : (
          <div className="timeline-card bg-ink-2/80 backdrop-blur-sm border border-ink-3 rounded-2xl p-6 md:p-8 hover:border-mark-dim/50 transition-colors duration-300 relative overflow-hidden group">
            {/* Subtle glow effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-mark/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              {/* Large year accent */}
              <span className="absolute -top-4 -right-2 text-6xl md:text-8xl font-display font-black text-ink-3/30 select-none z-0 pointer-events-none">
                {yearText}
              </span>

              <div className="flex flex-wrap items-center gap-3 mb-3 relative z-10">
                <span className="font-mono text-xs text-mark px-2 py-0.5 rounded-sm bg-mark/10 border border-mark/20">
                  {entry.dateRange}
                </span>
              </div>

              <h3 className="font-display text-xl md:text-2xl text-paper leading-snug mb-2 relative z-10">
                {entry.title}
              </h3>
              
              <p className="font-body text-base text-paper-dim mb-4 relative z-10">
                {entry.institution}
                {entry.location && (
                  <span className="text-muted">, {entry.location}</span>
                )}
              </p>

              {entry.detail && (
                <div className="inline-flex items-center relative z-10">
                  <span className="font-mono text-xs text-teal px-3 py-1.5 rounded-md bg-ink-3/50 border border-ink-3">
                    {entry.detail}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
