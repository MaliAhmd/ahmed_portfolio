"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export default function ScrollProgress() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2px] bg-hairline z-[60] pointer-events-none"
      aria-hidden="true"
    >
      <motion.div
        className="h-full bg-brass origin-left"
        style={{ scaleX }}
      />
    </div>
  );
}
