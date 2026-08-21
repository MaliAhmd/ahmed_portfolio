"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const NAV_ITEMS = [
  { label: "HOME", href: "#home", id: "home" },
  { label: "ABOUT", href: "#about", id: "about" },
  { label: "SKILLS", href: "#skills", id: "skills" },
  { label: "JOURNEY", href: "#journey", id: "journey" },
  { label: "PROJECTS", href: "#projects", id: "projects" },
  { label: "CONTACT", href: "#contact", id: "contact" },
];

export default function Navbar() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeSection, setActiveSection] = useState("home");
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = ["home", "about", "skills", "journey", "projects", "contact"];
      const scrollPosition = window.scrollY + 140;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-paper border-b border-hairline"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16 h-16 flex items-center justify-between">
        {/* Logo / Brand Mark & Name */}
        <a
          href="#home"
          className="group flex items-center space-x-3 text-ink hover:text-brass transition-colors py-1"
        >
          {/* Architectural Drafted Circular Monogram Badge */}
          <div className="relative w-8 h-8 border border-hairline group-hover:border-brass bg-paper-alt/80 flex items-center justify-center transition-colors rounded-full">
            <span className="font-mono text-[0.7rem] font-semibold tracking-tight text-ink group-hover:text-brass transition-colors select-none">
              AS
            </span>
          </div>

          <div className="flex flex-col">
            <span className="font-display text-base sm:text-lg font-normal tracking-tight leading-none text-ink group-hover:text-brass transition-colors">
              Ahmed Shahbaz
            </span>
            <span className="font-mono text-[0.58rem] sm:text-[0.62rem] tracking-[0.14em] text-ink-soft uppercase leading-none mt-1">
              SOFTWARE ENGINEER
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            const isHovered = hoveredNav === item.id;

            return (
              <a
                key={item.label}
                href={item.href}
                onMouseEnter={() => setHoveredNav(item.id)}
                onMouseLeave={() => setHoveredNav(null)}
                className={`font-mono text-[0.75rem] tracking-[0.12em] py-1 relative transition-colors ${
                  isActive
                    ? "text-brass font-medium"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                <span>{item.label}</span>

                {/* Sliding active indicator */}
                {isActive && !prefersReducedMotion && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-brass block"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                  />
                )}
                {isActive && prefersReducedMotion && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-brass block" />
                )}

                {/* Hover line draw left to right */}
                {!isActive && (
                  <motion.span
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-ink block origin-left pointer-events-none"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isHovered ? 1 : 0 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Button: Download CV */}
        <div className="hidden md:flex items-center">
          <a
            href="/cv/Ahmed-Shahbaz-CV.pdf"
            download="Ahmed-Shahbaz-CV.pdf"
            className="font-mono text-[0.72rem] tracking-[0.1em] uppercase px-3.5 py-1.5 border border-brass text-brass hover:bg-brass hover:text-paper transition-colors duration-150 rounded-[2px]"
          >
            Download CV
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden items-center space-x-3">
          <a
            href="/cv/Ahmed-Shahbaz-CV.pdf"
            download="Ahmed-Shahbaz-CV.pdf"
            className="font-mono text-[0.68rem] tracking-wider uppercase px-2.5 py-1 border border-brass text-brass hover:bg-brass hover:text-paper transition-colors rounded-[2px]"
          >
            CV
          </a>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="p-2 border border-hairline text-ink font-mono text-xs hover:border-ink transition-colors rounded-[2px]"
          >
            {isMobileMenuOpen ? "[✕ CLOSE]" : "[MENU]"}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15 }}
          className="md:hidden bg-paper border-b border-hairline px-6 py-4 space-y-3"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block font-mono text-xs tracking-widest py-2 border-b border-hairline/40 last:border-0 ${
                  isActive ? "text-brass font-medium" : "text-ink-soft hover:text-ink"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </motion.div>
      )}
    </motion.header>
  );
}
