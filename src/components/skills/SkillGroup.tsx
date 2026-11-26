"use client";

import { motion } from "framer-motion";
import type { SkillGroup as SkillGroupType } from "@/data/skills";
import { useReducedMotion } from "../providers/ReducedMotionProvider";
import { Code2, Layers, Wrench, Briefcase, ChevronRight } from "lucide-react";

interface SkillGroupProps {
  group: SkillGroupType;
  groupIndex: number;
}

export function SkillGroup({ group, groupIndex }: SkillGroupProps) {
  const reducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.05,
        delayChildren: reducedMotion ? 0 : groupIndex * 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: reducedMotion ? 0 : 0.4,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  // Assign specific icons based on group title
  const getIcon = (title: string) => {
    switch (title) {
      case "Languages & Tools":
        return <Code2 className="text-mark" size={24} />;
      case "Frameworks & Design":
        return <Layers className="text-teal" size={24} />;
      case "Working Style":
        return <Briefcase className="text-paper-dim" size={24} />;
      default:
        return <Code2 className="text-mark" size={24} />;
    }
  };

  const isWorkingStyle = group.title === "Working Style";

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className={`bg-ink-2 border border-ink-3 rounded-2xl p-6 md:p-8 flex flex-col transition-colors duration-500 hover:border-mark-dim/50`}
    >
      <div className="flex items-center gap-4 mb-6 md:mb-8">
        <div className="bg-ink p-3 rounded-xl border border-ink-3">
          {getIcon(group.title)}
        </div>
        <h3 className="font-display text-xl md:text-2xl text-paper">
          {group.title}
        </h3>
      </div>

      {isWorkingStyle ? (
        <ul className="flex flex-col gap-3 mt-auto">
          {group.skills.map((skill) => (
            <motion.li
              key={skill}
              variants={itemVariants}
              className="flex items-center gap-3 text-paper-dim font-body"
            >
              <ChevronRight size={14} className="text-mark shrink-0" />
              <span>{skill}</span>
            </motion.li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-wrap gap-2.5 mt-auto">
          {group.skills.map((skill) => (
            <motion.span
              key={skill}
              variants={itemVariants}
              className="font-mono text-xs text-teal border border-teal/20 bg-teal/5 px-3 py-1.5 rounded-sm hover:border-teal/50 hover:bg-teal/10 transition-colors duration-300"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      )}
    </motion.div>
  );
}
