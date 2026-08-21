"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const easeCurve: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface SkillItem {
  name: string;
  level: number; // 1 to 5
}

interface SkillGroup {
  category: string;
  code: string;
  skills: SkillItem[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend Development",
    code: "SPEC-FE-01",
    skills: [
      { name: "REACT.JS", level: 5 },
      { name: "RESPONSIVE WEB DESIGN", level: 5 },
      { name: "HTML5", level: 5 },
      { name: "CSS3", level: 5 },
      { name: "JAVASCRIPT", level: 4 },
      { name: "BOOTSTRAP", level: 4 },
    ],
  },
  {
    category: "Backend & Systems",
    code: "SPEC-BE-02",
    skills: [
      { name: "PYTHON (FLASK)", level: 5 },
      { name: "FASTAPI", level: 4 },
      { name: "MYSQL", level: 4 },
    ],
  },
  {
    category: "Data Science & Analytics",
    code: "SPEC-DS-03",
    skills: [
      { name: "PYTHON", level: 5 },
      { name: "PANDAS", level: 5 },
      { name: "DATA CLEANING & PREPROCESSING", level: 5 },
      { name: "EXPLORATORY DATA ANALYSIS (EDA)", level: 5 },
      { name: "NATURAL LANGUAGE PROCESSING (NLP)", level: 4 },
      { name: "NUMPY", level: 4 },
      { name: "DATA VISUALIZATION (MATPLOTLIB, SEABORN)", level: 4 },
      { name: "POWER BI", level: 4 },
    ],
  },
  {
    category: "Developer Tooling",
    code: "SPEC-TL-04",
    skills: [
      { name: "GIT & GITHUB", level: 5 },
    ],
  },
];

function SkillRow({
  skill,
  index,
  groupInView,
}: {
  skill: SkillItem;
  index: number;
  groupInView: boolean;
}) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const total = 5;
  const ticks = Array.from({ length: total }, (_, i) => i < skill.level);

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
      animate={
        groupInView || prefersReducedMotion
          ? { opacity: 1, x: 0 }
          : { opacity: 0, x: -8 }
      }
      transition={{
        duration: 0.35,
        delay: index * 0.04,
        ease: easeCurve,
      }}
      whileHover={
        prefersReducedMotion
          ? {}
          : {
              x: 2,
              backgroundColor: "rgba(228, 230, 220, 0.6)",
            }
      }
      className="flex items-center justify-between py-1.5 border-b border-hairline/30 last:border-0 px-2 rounded-[1px] transition-colors"
    >
      <span className="font-mono text-[0.75rem] tracking-[0.08em] text-ink">
        {skill.name}
      </span>

      {/* Sequential Circular Tick Meter */}
      <div
        className="select-none flex items-center space-x-1.5"
        aria-label={`${skill.level} out of ${total}`}
      >
        {ticks.map((isFilled, tickIdx) => {
          if (prefersReducedMotion) {
            return (
              <span
                key={tickIdx}
                className={`w-2 h-2 rounded-full inline-block ${
                  isFilled ? "bg-teal" : "border border-hairline bg-transparent"
                }`}
              />
            );
          }

          return (
            <motion.span
              key={tickIdx}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={
                groupInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.5 }
              }
              transition={{
                duration: 0.18,
                delay: (index * 0.04) + (tickIdx * 0.06) + 0.15,
                ease: "easeOut",
              }}
              className={`w-2 h-2 rounded-full inline-block ${
                isFilled ? "bg-teal" : "border border-hairline bg-transparent"
              }`}
            />
          );
        })}
      </div>
    </motion.div>
  );
}

function SkillGroupCard({ group }: { group: SkillGroup }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });

  return (
    <div
      ref={ref}
      className="border border-hairline bg-paper p-6 sm:p-7 rounded-[2px]"
    >
      {/* Group Header */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-hairline">
        <h3 className="font-mono text-xs tracking-widest text-ink uppercase font-semibold">
          {group.category}
        </h3>
        <span className="font-mono text-[0.68rem] tracking-wider text-brass uppercase">
          {group.code}
        </span>
      </div>

      {/* Skill Rows */}
      <div className="space-y-2">
        {group.skills.map((skill, idx) => (
          <SkillRow
            key={skill.name}
            skill={skill}
            index={idx}
            groupInView={isInView}
          />
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="skills"
      className="py-16 md:py-28 lg:py-32 bg-paper border-t border-hairline"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Eyebrow & Title */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: easeCurve }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-4 border-b border-hairline gap-4"
        >
          <div>
            <span className="font-mono text-[0.72rem] tracking-[0.15em] text-teal uppercase block mb-2">
              02 / SKILLS
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal text-ink">
              Technical Specifications
            </h2>
          </div>
          <p className="font-mono text-[0.72rem] tracking-widest text-ink-soft uppercase self-start sm:self-end">
            READOUT FORMAT: [● FILLED] [○ UNFILLED]
          </p>
        </motion.div>

        {/* Spec-Sheet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {SKILL_GROUPS.map((group) => (
            <SkillGroupCard key={group.code} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}
