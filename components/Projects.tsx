"use client";

import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const easeCurve: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface Project {
  index: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  linkHref: string;
}

const PROJECTS: Project[] = [
  {
    index: "01",
    title: "Sentiment Analysis via Social Media Mining (FYP)",
    category: "FINAL YEAR PROJECT · FULL-STACK & NLP",
    description:
      "A real-time data mining and sentiment intelligence platform that scrapes live feeds from Twitter (X) and Reddit, classifies emotional polarity using NLP machine learning models, and visualizes dynamic sentiment distribution across an interactive React analytical dashboard.",
    tags: ["React.js", "Flask", "Python", "NLP", "Pandas", "NumPy"],
    linkHref: "https://github.com/iamahmed861",
  },
  {
    index: "02",
    title: "Internet Usage Analysis Platform",
    category: "DATA ANALYTICS & VISUALIZATION",
    description:
      "An interactive exploratory data analysis platform and dashboard suite examining global and regional internet adoption trends, demographic shifts, broadband infrastructure distributions, and connectivity growth patterns.",
    tags: ["Python", "Streamlit", "Power BI", "Pandas", "Matplotlib"],
    linkHref: "https://github.com/iamahmed861",
  },
  {
    index: "03",
    title: "Sketchify — Image to Sketch Synthesizer",
    category: "COMPUTER VISION & GUI",
    description:
      "A standalone desktop computer vision utility that transforms photographs into realistic pencil sketches via OpenCV edge-detection filters and grayscale inversion algorithms, supporting live camera feeds and batch file conversion.",
    tags: ["Python", "OpenCV", "Tkinter", "Image Processing"],
    linkHref: "https://github.com/iamahmed861",
  },
  {
    index: "04",
    title: "Travel & Tour Guide Web Portal",
    category: "FULL-STACK WEB APPLICATION",
    description:
      "A responsive tourism discovery and trip management web portal featuring itinerary scheduling, destination guides, package booking workflows, and dynamic database querying via a relational MySQL schema.",
    tags: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5", "MySQL", "XAMPP"],
    linkHref: "https://github.com/iamahmed861",
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "0px 0px -50px 0px" });

  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Max 3.5 degrees tilt
    const rX = ((y - centerY) / centerY) * -3.5;
    const rY = ((x - centerX) / centerX) * 3.5;

    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.article
      ref={cardRef}
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      animate={
        isInView || prefersReducedMotion
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 24 }
      }
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: easeCurve,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        perspective: 1000,
        transform:
          !prefersReducedMotion && isHovered
            ? `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
            : "rotateX(0deg) rotateY(0deg)",
      }}
      className={`border bg-paper p-7 md:p-8 rounded-[2px] transition-all duration-200 flex flex-col justify-between ${
        isHovered ? "border-ink" : "border-hairline"
      }`}
    >
      <div>
        {/* Card Header Readout */}
        <div className="flex items-center justify-between pb-3 mb-5 border-b border-hairline/60">
          <span className="font-mono text-[0.68rem] tracking-widest text-teal uppercase">
            {project.category}
          </span>
          <span className="font-mono text-[0.72rem] tracking-widest text-brass">
            NO. {project.index}
          </span>
        </div>

        {/* Title with left-to-right drawing underline on hover */}
        <div className="relative inline-block mb-3">
          <h3 className="font-display text-xl sm:text-2xl font-normal text-ink">
            {project.title}
          </h3>
          <motion.span
            className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-teal origin-left block pointer-events-none"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: isHovered && !prefersReducedMotion ? 1 : 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          />
        </div>

        {/* Description */}
        <p className="font-sans text-sm sm:text-base text-ink-soft leading-relaxed mb-6">
          {project.description}
        </p>
      </div>

      <div>
        {/* Tech Tags with staggered entrance */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-hairline/40">
          {project.tags.map((tag, tagIdx) => (
            <motion.span
              key={tag}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={
                isInView || prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0 }
              }
              transition={{
                duration: 0.3,
                delay: (index * 0.1) + (tagIdx * 0.04) + 0.2,
              }}
              className="font-mono text-[0.68rem] tracking-wider uppercase px-2.5 py-1 border border-hairline text-ink-soft rounded-[1px] hover:border-ink-soft transition-colors"
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="projects"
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
              04 / PROJECTS
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal text-ink">
              Selected Works
            </h2>
          </div>
          <p className="font-mono text-[0.72rem] tracking-widest text-ink-soft uppercase self-start sm:self-end">
            TOTAL ARCHIVED: 04 WORKS
          </p>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
