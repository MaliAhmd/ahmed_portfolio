"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const easeCurve: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ContactChannel {
  label: string;
  value: string;
  href: string;
  note: string;
}

const CONTACT_CHANNELS: ContactChannel[] = [
  {
    label: "EMAIL DIRECT",
    value: "iamahmed861@gmail.com",
    href: "mailto:iamahmed861@gmail.com",
    note: "INQUIRIES & COLLABORATION",
  },
  {
    label: "PHONE / WHATSAPP",
    value: "+92 310 5235606",
    href: "tel:+923105235606",
    note: "DIRECT CONTACT",
  },
  {
    label: "LINKEDIN NETWORK",
    value: "linkedin.com/in/ahmed-shahbaz",
    href: "https://www.linkedin.com/in/ahmed-shahbaz-658110232/",
    note: "PROFESSIONAL PROFILE",
  },
  {
    label: "CODE REPOSITORIES",
    value: "github.com/iamahmed861",
    href: "https://github.com/iamahmed861",
    note: "OPEN SOURCE & PROJECTS",
  },
];

function MagneticContactCard({
  channel,
  index,
}: {
  channel: ContactChannel;
  index: number;
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const cardRef = useRef<HTMLAnchorElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 250, mass: 0.1 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Subtle nudge max 6px
    const distanceX = (e.clientX - centerX) * 0.08;
    const distanceY = (e.clientY - centerY) * 0.08;

    mouseX.set(Math.max(-6, Math.min(6, distanceX)));
    mouseY.set(Math.max(-6, Math.min(6, distanceY)));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.a
      ref={cardRef}
      href={channel.href}
      target={channel.href.startsWith("http") ? "_blank" : undefined}
      rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReducedMotion ? {} : { x, y }}
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: index * 0.08,
        ease: easeCurve,
      }}
      className="group border border-hairline bg-paper p-5 sm:p-6 rounded-[2px] hover:border-ink transition-colors flex flex-col justify-between"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[0.68rem] tracking-widest text-ink-soft uppercase">
          {channel.label}
        </span>
        <span className="font-mono text-[0.65rem] tracking-wider text-teal uppercase">
          {channel.note}
        </span>
      </div>
      <div className="flex items-center justify-between">
        <span className="font-mono text-sm sm:text-base text-ink group-hover:text-brass transition-colors break-all">
          {channel.value}
        </span>
        <span className="font-mono text-xs text-brass transform group-hover:translate-x-1.5 transition-transform select-none ml-2">
          →
        </span>
      </div>
    </motion.a>
  );
}

export default function Contact() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const headlineRef = useRef<HTMLDivElement>(null);
  const isHeadlineInView = useInView(headlineRef, { once: true, margin: "0px 0px -40px 0px" });

  return (
    <footer
      id="contact"
      className="pt-16 md:pt-28 lg:pt-32 pb-12 bg-paper-alt border-t border-hairline"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Eyebrow */}
        <div className="mb-8">
          <span className="font-mono text-[0.72rem] tracking-[0.15em] text-teal uppercase block mb-2">
            05 / CONTACT & INQUIRIES
          </span>

          {/* Clip-path wipe reveal for headline */}
          <div ref={headlineRef} className="overflow-hidden">
            <motion.h2
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }
              }
              animate={
                isHeadlineInView || prefersReducedMotion
                  ? { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)" }
                  : { clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }
              }
              transition={{
                duration: 0.65,
                delay: 0.1,
                ease: easeCurve,
              }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-ink leading-tight"
            >
              Let&apos;s build something.
            </motion.h2>
          </div>
        </div>

        <motion.p
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="font-sans text-base sm:text-lg text-ink-soft max-w-2xl font-normal leading-relaxed mb-12"
        >
          Available for software engineering roles, full-stack web development projects, and analytical data contracts.
        </motion.p>

        {/* Contact Direct Links with Magnetic Pull */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-20">
          {CONTACT_CHANNELS.map((channel, idx) => (
            <MagneticContactCard
              key={idx}
              channel={channel}
              index={idx}
            />
          ))}
        </div>

        {/* Bottom Hairline Footer Bar */}
        <div className="pt-8 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[0.7rem] tracking-wider text-ink-soft uppercase text-center sm:text-left">
            © {new Date().getFullYear()} AHMED SHAHBAZ · ALL RIGHTS RESERVED
          </p>

          <a
            href="/cv/Ahmed-Shahbaz-CV.pdf"
            download="Ahmed-Shahbaz-CV.pdf"
            className="font-mono text-[0.72rem] tracking-[0.1em] uppercase px-4 py-2 border border-brass text-brass hover:bg-brass hover:text-paper transition-colors duration-150 rounded-[2px] inline-flex items-center space-x-2"
          >
            <span>Download CV [PDF]</span>
            <span className="select-none">↓</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
