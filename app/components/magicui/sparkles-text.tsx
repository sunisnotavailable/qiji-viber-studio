"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface Sparkle {
  id: string;
  x: string;
  y: string;
  color: string;
  delay: number;
  scale: number;
  lifespan: number;
}

interface SparklesTextProps {
  text: string;
  className?: string;
  sparklesCount?: number;
  colors?: { first: string; second: string };
}

const random = (min: number, max: number) =>
  Math.random() * (max - min) + min;

const generateSparkle = (colors: { first: string; second: string }): Sparkle => ({
  id: Math.random().toString(36).slice(2),
  x: `${random(0, 100)}%`,
  y: `${random(0, 100)}%`,
  color: Math.random() > 0.5 ? colors.first : colors.second,
  delay: random(0, 2),
  scale: random(0.4, 1.2),
  lifespan: random(1.5, 3),
});

export function SparklesText({
  text,
  className,
  sparklesCount = 10,
  colors = { first: "#0052D4", second: "#4d8fff" },
}: SparklesTextProps) {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    const initial = Array.from({ length: sparklesCount }, () =>
      generateSparkle(colors),
    );
    setSparkles(initial);

    const interval = setInterval(() => {
      setSparkles((prev) => {
        const next = [...prev];
        const idx = Math.floor(Math.random() * next.length);
        next[idx] = generateSparkle(colors);
        return next;
      });
    }, 400);

    return () => clearInterval(interval);
  }, [sparklesCount, colors]);

  return (
    <span className={cn("relative inline-block", className)}>
      <AnimatePresence>
        {sparkles.map((sparkle) => (
          <motion.svg
            key={sparkle.id}
            className="pointer-events-none absolute"
            style={{
              left: sparkle.x,
              top: sparkle.y,
              zIndex: 10,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: sparkle.scale }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 0.6, delay: sparkle.delay }}
            width="12"
            height="12"
            viewBox="0 0 12 12"
          >
            <path
              d="M6 0 L7 5 L12 6 L7 7 L6 12 L5 7 L0 6 L5 5 Z"
              fill={sparkle.color}
            />
          </motion.svg>
        ))}
      </AnimatePresence>
      <span className="relative z-10">{text}</span>
    </span>
  );
}
