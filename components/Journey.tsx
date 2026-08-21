"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const easeCurve: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  location?: string;
  description: string;
  highlights: string[];
}

const TIMELINE_DATA: TimelineEntry[] = [
  {
    period: "AUG 2025 — PRESENT",
    role: "Relationship Executive",
    organization: "United Bank Limited (UBL)",
    location: "Wah Cantt / Islamabad",
    description:
      "Managing institutional and consumer client portfolios, coordinating account services, advising on financial products, and optimizing operational workflows.",
    highlights: [
      "Client relationship management & financial services delivery",
      "Operational coordination across core banking systems",
      "Cross-functional stakeholder communication & client portfolio growth",
    ],
  },
  {
    period: "OCT 2024 — DEC 2024",
    role: "Web Developer (Intern)",
    organization: "Smart Tech Solutions",
    location: "Islamabad",
    description:
      "Engineered responsive user interfaces and modular frontend components for internal enterprise resource planning (ERP) dashboard systems.",
    highlights: [
      "Architected core dashboard UI components with HTML5, CSS3, JavaScript, and Bootstrap",
      "Collaborated with senior engineers on component modularity and cross-browser consistency",
      "Optimized page rendering latency and mobile layout responsiveness",
    ],
  },
  {
    period: "AUG 2024 — OCT 2024",
    role: "Web Development & Data Analysis (Intern)",
    organization: "Koncept Solutions",
    location: "Islamabad",
    description:
      "Conducted exploratory data analysis on real-world datasets and developed responsive web interfaces for data reporting.",
    highlights: [
      "Performed structured data cleaning, preprocessing, and statistical analysis with Pandas and NumPy",
      "Generated analytical reporting dashboards and visual chart summaries",
      "Built clean, responsive client-facing web templates",
    ],
  },
];

function TimelineItem({
  item,
  index,
}: {
  item: TimelineEntry;
  index: number;
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const itemRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(itemRef, { once: true, margin: "0px 0px -60px 0px" });

  return (
    <div ref={itemRef} className="relative group">
      {/* Square Tick Marker on Hairline */}
      <motion.div
        initial={prefersReducedMotion ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        animate={
          isInView || prefersReducedMotion
            ? { scale: 1, opacity: 1 }
            : { scale: 0, opacity: 0 }
        }
        transition={{
          duration: 0.35,
          delay: 0.05,
          ease: [0.34, 1.56, 0.64, 1] as const,
        }}
        className="absolute -left-[27px] sm:-left-[29px] md:-left-[31px] top-1.5 w-[9px] h-[9px] bg-teal border border-paper rounded-full group-hover:bg-brass transition-colors z-10"
      />

      {/* Content Container (fades + slides from right) */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
        animate={
          isInView || prefersReducedMotion
            ? { opacity: 1, x: 0 }
            : { opacity: 0, x: 20 }
        }
        transition={{
          duration: 0.5,
          delay: 0.12,
          ease: easeCurve,
        }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8"
      >
        {/* Period Column */}
        <div className="lg:col-span-4">
          <span className="font-mono text-xs tracking-widest text-brass font-medium uppercase block">
            {item.period}
          </span>
          <span className="font-mono text-[0.7rem] tracking-wider text-ink-soft uppercase mt-1 block">
            {item.organization}
          </span>
        </div>

        {/* Role & Description Column */}
        <div className="lg:col-span-8">
          <h3 className="font-sans text-lg sm:text-xl font-medium text-ink mb-2">
            {item.role}
          </h3>
          <p className="font-sans text-sm sm:text-base text-ink-soft leading-relaxed mb-4">
            {item.description}
          </p>

          {/* Highlights */}
          <ul className="space-y-2 border-l border-hairline/80 pl-4">
            {item.highlights.map((highlight, hIdx) => (
              <li
                key={hIdx}
                className="font-sans text-xs sm:text-sm text-ink-soft flex items-start"
              >
                <span className="text-teal font-mono mr-2 select-none">›</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}

export default function Journey() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 35,
    restDelta: 0.001,
  });

  return (
    <section
      id="journey"
      ref={containerRef}
      className="py-16 md:py-28 lg:py-32 bg-paper-alt border-t border-hairline"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Eyebrow & Title */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: easeCurve }}
          className="mb-14"
        >
          <span className="font-mono text-[0.72rem] tracking-[0.15em] text-teal uppercase block mb-2">
            03 / JOURNEY
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal text-ink">
            Experience & Chronology
          </h2>
        </motion.div>

        {/* Timeline Root Container */}
        <div className="relative pl-6 sm:pl-8 md:pl-10">
          {/* Hairline Track (Background) */}
          <div className="absolute left-[3px] sm:left-[5px] md:left-[7px] top-2 bottom-4 w-[1px] bg-hairline" />

          {/* Animated Hairline Line that draws downward */}
          {!prefersReducedMotion && (
            <motion.div
              style={{ scaleY: lineScaleY }}
              className="absolute left-[3px] sm:left-[5px] md:left-[7px] top-2 bottom-4 w-[1px] bg-teal origin-top"
            />
          )}

          {/* Timeline Entries */}
          <div className="space-y-12 md:space-y-16">
            {TIMELINE_DATA.map((item, index) => (
              <TimelineItem key={index} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
