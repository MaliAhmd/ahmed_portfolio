"use client";

import { useEffect, useState, useCallback } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

const GLYPHS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ/<>[]_~#*+:=•";

interface UseTextScrambleOptions {
  duration?: number; // total duration in ms
  delay?: number;
  trigger?: boolean;
}

export function useTextScramble(
  targetText: string,
  options: UseTextScrambleOptions = {}
) {
  const { duration = 500, delay = 0, trigger = true } = options;
  const prefersReducedMotion = usePrefersReducedMotion();
  const [displayText, setDisplayText] = useState(targetText);

  const startScramble = useCallback(() => {
    if (prefersReducedMotion || !trigger) {
      setDisplayText(targetText);
      return;
    }

    let frame = 0;
    const totalFrames = Math.max(12, Math.floor(duration / 30));
    let animationFrameId: number;

    const timeoutId = setTimeout(() => {
      const update = () => {
        frame++;
        const progress = frame / totalFrames;
        const charsSettled = Math.floor(progress * targetText.length);

        let output = "";
        for (let i = 0; i < targetText.length; i++) {
          const char = targetText[i];
          if (char === " " || char === "·" || char === "/" || char === "-") {
            output += char;
          } else if (i < charsSettled) {
            output += char;
          } else {
            output += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          }
        }

        setDisplayText(output);

        if (frame < totalFrames) {
          animationFrameId = requestAnimationFrame(update);
        } else {
          setDisplayText(targetText);
        }
      };

      animationFrameId = requestAnimationFrame(update);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [targetText, duration, delay, trigger, prefersReducedMotion]);

  useEffect(() => {
    const cleanup = startScramble();
    return () => {
      if (cleanup) cleanup();
    };
  }, [startScramble]);

  return displayText;
}
