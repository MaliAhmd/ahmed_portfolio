"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const EDUCATION = [
  {
    period: "2020 — 2024",
    degree: "Bachelor of Software Engineering (BSE)",
    institution: "COMSATS University Islamabad, Wah Campus",
    details: "Focus on software architecture, algorithms, web development, and data mining.",
  },
  {
    period: "2018 — 2020",
    degree: "Intermediate (Pre-Engineering)",
    institution: "Punjab Superior College, Wah Campus",
    details: "Mathematics, Physics, and analytical problem-solving foundation.",
  },
  {
    period: "2016 — 2018",
    degree: "Matriculation, Computer Science",
    institution: "Farooqi Model High School, Wah Cantt",
    details: "Early introduction to programming paradigms and computer science fundamentals.",
  },
];

const cubicEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function About() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const itemVariants: Variants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: cubicEase },
    },
  };

  return (
    <section
      id="about"
      className="py-16 md:py-28 lg:py-32 bg-paper-alt border-t border-hairline"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Eyebrow & Title */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={itemVariants}
          className="mb-12"
        >
          <span className="font-mono text-[0.72rem] tracking-[0.15em] text-teal uppercase block mb-2">
            01 / ABOUT
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal text-ink">
            Background & Foundation
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Narrative Column */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.08 }}
            className="lg:col-span-6 space-y-6"
          >
            <motion.p variants={itemVariants} className="font-sans text-base sm:text-lg text-ink leading-relaxed">
              I am a Software Engineering graduate from COMSATS University Islamabad (Wah Campus, 2020–2024) with a strong foundation across web application development, API design, and data analytics.
            </motion.p>
            <motion.p variants={itemVariants} className="font-sans text-base text-ink-soft leading-relaxed">
              My work spans designing interactive frontend systems with React, developing structured backend services in Flask and FastAPI, and uncovering actionable signals from raw data through exploratory analysis and NLP.
            </motion.p>
            <motion.p variants={itemVariants} className="font-sans text-base text-ink-soft leading-relaxed">
              Currently, I balance client-facing financial operations at United Bank Limited (UBL) with active software engineering projects, bringing discipline, communication, and technical rigor to every challenge.
            </motion.p>

            {/* Certification Mono Tagged Line */}
            <motion.div variants={itemVariants} className="pt-4">
              <div className="border border-hairline bg-paper px-4 py-3 rounded-[2px] inline-flex items-center space-x-3">
                <span className="w-1.5 h-1.5 bg-brass rounded-full inline-block flex-shrink-0" />
                <span className="font-mono text-[0.72rem] tracking-wider text-ink uppercase">
                  CERTIFICATION: Web Development · Smart Tech Solutions (2024)
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Education Column */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.08 }}
            className="lg:col-span-6"
          >
            <motion.h3
              variants={itemVariants}
              className="font-mono text-xs tracking-widest text-ink uppercase mb-6 pb-2 border-b border-hairline"
            >
              Academic Background
            </motion.h3>

            <div className="space-y-6">
              {EDUCATION.map((edu, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="border-b border-hairline/60 pb-6 last:border-0 last:pb-0"
                >
                  <div className="flex items-baseline justify-between mb-1.5">
                    <span className="font-mono text-[0.72rem] tracking-widest text-brass uppercase">
                      {edu.period}
                    </span>
                  </div>
                  <h4 className="font-sans font-medium text-base text-ink mb-1">
                    {edu.degree}
                  </h4>
                  <p className="font-sans text-sm text-ink-soft mb-1">
                    {edu.institution}
                  </p>
                  <p className="font-sans text-xs text-ink-soft/80">
                    {edu.details}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
