"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTextScramble } from "@/hooks/useTextScramble";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const easeCurve: [number, number, number, number] = [0.22, 1, 0.36, 1];

function CountUp({
  target,
  suffix = "",
  prefix = "",
  duration = 800,
  delay = 700,
}: {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  delay?: number;
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [count, setCount] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setCount(target);
      return;
    }

    const timer = setTimeout(() => {
      const startTime = performance.now();
      const startVal = 0;

      const update = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // easeOutCubic
        const ease = 1 - Math.pow(1 - progress, 3);
        const currentVal = Math.floor(startVal + (target - startVal) * ease);

        setCount(currentVal);

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          setCount(target);
        }
      };

      requestAnimationFrame(update);
    }, delay);

    return () => clearTimeout(timer);
  }, [target, duration, delay, prefersReducedMotion]);

  return (
    <span className="tabular-nums">
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

export default function Hero() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const eyebrowText = useTextScramble(
    "SOFTWARE ENGINEER · WEB DEVELOPER · DATA ANALYST",
    { duration: 550, delay: 100 }
  );

  return (
    <section
      id="home"
      className="pt-28 pb-16 md:pt-40 md:pb-24 lg:pt-44 lg:pb-28 bg-paper relative"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Eyebrow */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="flex items-center space-x-3 mb-6"
        >
          <span className="w-2 h-2 bg-teal rounded-full inline-block" />
          <p className="font-mono text-[0.72rem] md:text-[0.78rem] tracking-[0.14em] uppercase text-ink-soft min-h-[1.2em]">
            {eyebrowText}
          </p>
        </motion.div>

        {/* Display Headline with clip-path wipe reveal */}
        <div className="overflow-hidden mb-8">
          <motion.h1
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }
            }
            animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)" }}
            transition={{
              duration: 0.65,
              delay: 0.25,
              ease: easeCurve,
            }}
            className="font-display text-[2.75rem] leading-[1.05] sm:text-6xl md:text-7xl lg:text-[5.25rem] font-normal text-ink tracking-tight"
          >
            Ahmed Shahbaz
          </motion.h1>
        </div>

        {/* Sub-line Narrative */}
        <motion.p
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 12 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: 0.45,
            ease: easeCurve,
          }}
          className="font-sans text-lg sm:text-xl md:text-2xl text-ink-soft max-w-2xl font-normal leading-relaxed mb-10"
        >
          I build scalable web applications and translate data into decisions — from React dashboards to NLP-driven sentiment analysis.
        </motion.p>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center gap-4 mb-16">
          <motion.a
            href="#projects"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.6, ease: "easeOut" }}
            className="inline-flex items-center justify-center font-mono text-xs tracking-widest uppercase px-6 py-3.5 border border-ink text-ink bg-transparent hover:bg-ink hover:text-paper transition-colors duration-150 rounded-[2px]"
          >
            View Projects ↓
          </motion.a>
          <motion.a
            href="/cv/Ahmed-Shahbaz-CV.pdf"
            download="Ahmed-Shahbaz-CV.pdf"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.66, ease: "easeOut" }}
            className="inline-flex items-center justify-center font-mono text-xs tracking-widest uppercase px-6 py-3.5 border border-brass text-brass bg-transparent hover:bg-brass hover:text-paper transition-colors duration-150 rounded-[2px]"
          >
            Download CV [PDF]
          </motion.a>
        </div>

        {/* Spec-sheet Stats Readout with CountUp */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.7 }}
          className="border-t border-b border-hairline py-4 grid grid-cols-3 divide-x divide-hairline"
        >
          <div className="pr-4 md:pr-8">
            <span className="block font-mono text-[0.68rem] tracking-widest text-ink-soft uppercase mb-1">
              INDEX 01
            </span>
            <span className="font-mono text-sm sm:text-base md:text-lg font-medium text-ink tracking-wider">
              <CountUp target={4} suffix="+ PROJECTS" delay={700} />
            </span>
          </div>
          <div className="px-4 md:px-8">
            <span className="block font-mono text-[0.68rem] tracking-widest text-ink-soft uppercase mb-1">
              INDEX 02
            </span>
            <span className="font-mono text-sm sm:text-base md:text-lg font-medium text-ink tracking-wider">
              <CountUp target={3} suffix=" INTERNSHIPS" delay={750} />
            </span>
          </div>
          <div className="pl-4 md:pl-8">
            <span className="block font-mono text-[0.68rem] tracking-widest text-ink-soft uppercase mb-1">
              INDEX 03
            </span>
            <span className="font-mono text-sm sm:text-base md:text-lg font-medium text-teal tracking-wider">
              <CountUp target={2024} prefix="BSE " delay={800} />
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
